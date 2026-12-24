/* Mantle cell lymphoma — NEW (batch N-330, 22 Dec 2026). Related: non-hodgkin-lymphoma, follicular-lymphoma, chronic-lymphocytic-leukaemia, leukaemia-lymphoma, splenomegaly-approach, lymphocytosis-approach, tumour-lysis-syndrome, febrile-neutropenia, af-adult, marginal-zone-lymphoma. Sources (search summaries): JCO 2025 review (BTK inhibition in first line); TRIANGLE commentary (ibrutinib added to R-CHOP/R-DHAP ± ASCT improved FFS/OS at 4.5 y; ASCT benefit uncertain); reviews PMC9710495, PMC10888497, PMC8954159 (MIPI, Ki-67, TP53, del17p, blastoid; immunochemotherapy ± ASCT standard; BTKi in R/R; pirtobrutinib). Genetics, epidemiology, elderly regimen, indolent observation, TP53 approach recalled, marked. Calculator: mclcalc. */
registerPage({
id: "mantle-cell-lymphoma",
title: "Mantle cell lymphoma",
subtitle: "A B-cell lymphoma with t(11;14) and cyclin D1 overexpression, usually advanced at diagnosis in older men (recalled). It involves nodes, spleen, marrow, blood and the GI tract. Prognosis (via search summary): MIPI, Ki-67, TP53 mutation/del17p, complex karyotype and blastoid/pleomorphic histology are high-risk features. Treatment (via search summary): Immunochemotherapy with or without autologous transplant has been standard; TRIANGLE: adding ibrutinib to induction and maintenance improved outcomes, questioning routine ASCT in younger fit patients; BTK inhibitors are central in relapse; pirtobrutinib is a non-covalent option; Recalled: Older or unfit: bendamustine-rituximab (with or without a BTK inhibitor), then rituximab maintenance; Indolent leukaemic non-nodal MCL may be observed; TP53-mutated disease responds poorly to chemotherapy (trials, CAR-T);",
age: "Older adults (median ~65); men 3:1", specs: ["onc","medicine"],
keywords: ["mantle cell lymphoma","cyclin D1 t(11;14)","SOX11","MIPI score","Ki-67 lymphoma","blastoid variant","TP53 mantle cell","ibrutinib TRIANGLE","BTK inhibitor lymphoma","autologous stem cell transplant lymphoma","rituximab maintenance","lymphomatous polyposis GI"],
related: ["non-hodgkin-lymphoma","follicular-lymphoma","chronic-lymphocytic-leukaemia","leukaemia-lymphoma","splenomegaly-approach","lymphocytosis-approach","tumour-lysis-syndrome","febrile-neutropenia","af-adult","marginal-zone-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Generalised lymphadenopathy, splenomegaly, lymphocytosis or GI polyps in an older man, with a biopsy showing cyclin D1-positive lymphoma, is mantle cell lymphoma: stratify with MIPI, Ki-67, TP53 and histology, treat fit patients with intensive immunochemotherapy (now often with a BTK inhibitor), older patients with bendamustine-rituximab-based therapy and maintenance, and observe selected indolent cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Marker</h4><p>Cyclin D1.</p></div>
<div><h4>Who</h4><p>Older men.</p></div>
<div><h4>Risk</h4><p>MIPI, Ki-67, TP53.</p></div>
<div><h4>Fit</h4><p>Intensive ± BTKi.</p></div>
<div><h4>Older</h4><p>BR ± BTKi.</p></div>
<div><h4>Relapse</h4><p>BTKi, CAR-T.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cyclin D1 immunohistochemistry may need referral; treatment usually occurs abroad under the government referral scheme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5–7% of NHL (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cyclin D1 drives cell cycle; BCR signalling via BTK.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of ASCT in BTKi era.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nodes, splenomegaly, B symptoms, GI bleeding/polyps, leukaemic phase.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CLL, follicular, marginal zone, DLBCL.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy + cyclin D1/SOX11, Ki-67, TP53, FBC, LDH, PET-CT, marrow, endoscopy if indicated.</li></ul>
` },

{ id: "staging", title: "MCL tool", html: `
<p>Enter details: the tool suggests a pathway.</p>
<div class="calc" data-calc="mclcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fitness and risk guide therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rituximab, bendamustine, ibrutinib, acalabrutinib (specialist); ${dr("allopurinol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>BTKi: AF and bleeding risk — review anticoagulants.</li><li>HBV: prophylaxis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Asymptomatic leukaemic, low Ki-67", "Consider observation"],["Blastoid, TP53 mutated", "Trial/novel agents"],["AF on ibrutinib", "Cardio-onc; consider switch"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Relapse, infections, TLS, BTKi toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("MCL confirmed", [F.s("MIPI, Ki-67, TP53"), F.a, F.d("Fit for intensive?"), F.b([["Yes", F.e("Immunochemo + BTKi ± ASCT")], ["No", F.e("BR ± BTKi; maintenance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Called CLL", "Wrong therapy", "Cyclin D1"],["No TP53 test", "Chemo failure", "Test"],["Ignoring AF on BTKi", "Stroke", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Translocation?", "t(11;14).")}
${qa("Intern/MO", "Prognostic score?", "MIPI.")}
${qa("Specialist", "TRIANGLE drug?", "Ibrutinib.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MCL and BTK approaches (via search summary). <a href="https://ascopubs.org/doi/10.1200/JCO-25-00146" target="_blank" rel="noopener">JCO</a></li>
<li id="ref-2">MCL review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10888497/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MCL review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9710495/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prognosis, TRIANGLE", "<span class='warn'>Search summary</span>", "Reviews"],["Genetics, elderly", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mclcalc"]], "qc")}
` }
]
});
