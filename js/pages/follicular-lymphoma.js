/* Follicular lymphoma — NEW (batch N-330, 22 Dec 2026). Related: non-hodgkin-lymphoma, hodgkin-lymphoma, leukaemia-lymphoma, chronic-lymphocytic-leukaemia, neck-lump-adult, splenomegaly-approach, febrile-neutropenia, tumour-lysis-syndrome, chemo-symptoms, marginal-zone-lymphoma. Sources (search summaries): ESMO follicular lymphoma guideline (2020 update; Dreyling Ann Oncol 2021 — watch and wait; anti-CD20 immunochemotherapy); EHO 2024 review (POD24 OS 68%/50% at 2/5 y vs 97%/90%); PMC12167646 (rituximab monotherapy prolongs time to next treatment 9.9 vs 2.7 y; POD24 10–20%; re-biopsy at progression); Haematologica 2024 (PMC11443368 — GELF origins; number of criteria did not predict PFS); GELTAMO 2026 (MDPI — rituximab monotherapy acceptable for low burden). Epidemiology, radiotherapy for early stage, transformation rate, CAR-T/bispecifics recalled, marked. Calculator: follymcalc. */
registerPage({
id: "follicular-lymphoma",
title: "Follicular lymphoma",
subtitle: "The commonest indolent B-cell non-Hodgkin lymphoma: painless lymphadenopathy in older adults, with t(14;18)/BCL2 (recalled). Management (ESMO 2020 and reviews; via search summary): Watch and wait for asymptomatic, low-burden disease; rituximab monotherapy is an option; GELF criteria (high tumour burden) guide when to start treatment, though they may not predict PFS; POD24 (progression within 24 months, 10–20%) carries poor survival; Re-biopsy at progression to look for transformation; Recalled: Stage I–II: involved-site radiotherapy, potentially curative; Advanced high-burden disease: anti-CD20 plus chemotherapy (bendamustine, CHOP or CVP), with or without maintenance; Transformation to DLBCL (~2–3%/year) presents with rapid nodal growth, high LDH or B symptoms; Relapse options: CAR-T, bispecific antibodies;",
age: "Adults (median ~60)", specs: ["onc","medicine"],
keywords: ["follicular lymphoma","indolent non-Hodgkin lymphoma","painless lymphadenopathy older adult","watch and wait lymphoma","GELF criteria","rituximab monotherapy","bendamustine rituximab","obinutuzumab maintenance","POD24","histological transformation DLBCL","t(14;18) BCL2","FLIPI"],
related: ["non-hodgkin-lymphoma","hodgkin-lymphoma","leukaemia-lymphoma","chronic-lymphocytic-leukaemia","neck-lump-adult","splenomegaly-approach","febrile-neutropenia","tumour-lysis-syndrome","chemo-symptoms","marginal-zone-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Painless, waxing-and-waning lymph nodes in an older adult with a biopsy showing follicular lymphoma usually need no immediate treatment: observe low-burden asymptomatic disease (or offer rituximab), treat when GELF-type high-burden features appear with anti-CD20-based therapy, use radiotherapy for limited-stage disease, and re-biopsy any rapid progression to exclude transformation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Type</h4><p>Indolent B-NHL.</p></div>
<div><h4>Sign</h4><p>Painless nodes.</p></div>
<div><h4>Low burden</h4><p>Watch/rituximab.</p></div>
<div><h4>High burden</h4><p>Immunochemo.</p></div>
<div><h4>Early stage</h4><p>Radiotherapy.</p></div>
<div><h4>Danger</h4><p>Transformation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, excision node biopsy and histology are done at JDWNRH; immunohistochemistry, PET and chemoimmunotherapy may require referral; watch-and-wait is safe with reliable follow-up ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~20–25% of NHL in Western series, less in Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>BCL2 overexpression from t(14;18) blocks apoptosis of germinal centre B cells.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of GELF criteria; maintenance.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lymphadenopathy, splenomegaly, cytopenias, B symptoms uncommon.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reactive nodes, TB lymphadenitis, CLL, DLBCL, Hodgkin.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Excision biopsy (not FNA), FBC, LDH, HIV/HBV/HCV, CT or PET-CT, marrow if needed.</li></ul>
` },

{ id: "staging", title: "Follicular lymphoma tool", html: `
<p>Enter details: the tool checks treatment triggers.</p>
<div class="calc" data-calc="follymcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-adapted; observe when appropriate.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rituximab, bendamustine, obinutuzumab (specialist); ${dr("allopurinol")} for TLS risk; ${dr("aciclovir")} prophylaxis with bendamustine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HBV carriers: antiviral prophylaxis before anti-CD20.</li><li>Elderly: rituximab alone often suitable.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Small nodes, no symptoms", "Watch and wait"],["Bulky nodes, cytopenias", "Immunochemotherapy"],["One node grows fast, LDH rises", "Re-biopsy: transformation?"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Transformation, cytopenias, infection, compression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review every 3–6 months; imaging when indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Follicular lymphoma confirmed", [F.s("Stage, assess burden"), F.a, F.d("High burden/symptoms?"), F.b([["Yes", F.e("Anti-CD20 ± chemo")], ["No", F.e("Watch or rituximab; RT if limited")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FNA only", "Grade unclear", "Excision biopsy"],["Treating low burden", "Toxicity", "Watch"],["Missing HBV", "Reactivation", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Translocation?", "t(14;18).")}
${qa("Intern/MO", "Low-burden approach?", "Watch and wait.")}
${qa("Specialist", "POD24 means?", "Progression within 24 months — poor prognosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESMO follicular lymphoma guideline (via search summary). <a href="https://esmo.org/guidelines/haematological-malignancies/follicular-lymphoma" target="_blank" rel="noopener">ESMO</a></li>
<li id="ref-2">Follicular lymphoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12167646/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">GELF criteria study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11443368/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Watch-wait, GELF, POD24", "<span class='warn'>Search summary</span>", "ESMO/reviews"],["Regimens, RT", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "follymcalc"]], "qc")}
` }
]
});
