/* Large granular lymphocytic (LGL) leukaemia — NEW (batch N-310, 22 Dec 2026). Related: neutropenia-approach, lymphocytosis-approach, ra-adult, chronic-lymphocytic-leukaemia, febrile-neutropenia, evans-syndrome, non-hodgkin-lymphoma, leukaemia-lymphoma, microcytic-anaemia-approach, primary-immunodeficiency. Sources (search summaries): Cheon et al. review (PMC7234906 — definite diagnosis chronic clonal T/NK LGL in clinical context; STAT3/STAT5B; Felty overlap); ASCO Educational Book LGL leukaemia (EDBK_200689); Korean review (LGL > 2×10⁹/L suspicion; molecular clonality); MTX in T-LGL and STAT3 (PMC5308661 — MTX ± prednisone effective; no uniform recommendations); first-line MTX, cyclophosphamide, ciclosporin; French RCT; Semenzato 2023 Blood Rev. Phenotype, indications, observation recalled, marked. Calculator: lglcalc. */
registerPage({
id: "large-granular-lymphocyte-leukaemia",
title: "Large granular lymphocytic (LGL) leukaemia",
subtitle: "A chronic, usually indolent clonal proliferation of cytotoxic T cells (CD3+, CD8+, CD57+) or NK cells (recalled). Presentation: classically neutropenia with recurrent infections, anaemia (sometimes pure red cell aplasia), splenomegaly and rheumatoid arthritis. Felty syndrome overlaps and shares STAT3 mutations (via search summary). Diagnosis (via search summary): LGLs over 2×10⁹/L in blood raise suspicion (lower counts possible); clonality by TCR rearrangement or flow cytometry confirms. STAT3 mutations are found in about 30–40% and are linked to symptomatic disease (recalled percentage). Treatment (via search summary): Indications (recalled): severe neutropenia (ANC under 0.5), moderate neutropenia with infections, symptomatic or transfusion-dependent anaemia, associated autoimmune disease; First line: single-agent immunosuppression with methotrexate, cyclophosphamide or ciclosporin; No uniform recommendations; a French RCT compared MTX vs cyclophosphamide; Recalled: observe if asymptomatic (about a third never need treatment); G-CSF short-term for infection;",
age: "Adults (median ~60)", specs: ["onc","medicine"],
keywords: ["large granular lymphocytic leukaemia","T-LGL leukaemia","chronic neutropenia recurrent infections","rheumatoid arthritis neutropenia splenomegaly","Felty syndrome","STAT3 mutation","CD8 CD57 clonal T cells","pure red cell aplasia","TCR gene rearrangement clonality","methotrexate neutropenia LGL","cyclophosphamide ciclosporin LGL","NK-cell lymphocytosis"],
related: ["neutropenia-approach","lymphocytosis-approach","ra-adult","chronic-lymphocytic-leukaemia","febrile-neutropenia","evans-syndrome","non-hodgkin-lymphoma","leukaemia-lymphoma","microcytic-anaemia-approach","primary-immunodeficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained chronic neutropenia (often with rheumatoid arthritis, splenomegaly or anaemia) and an excess of large granular lymphocytes on the film should prompt flow cytometry and TCR clonality for LGL leukaemia — observe if asymptomatic, treat severe or infection-complicated neutropenia or transfusion-dependent anaemia with low-dose methotrexate, cyclophosphamide or ciclosporin.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cells</h4><p>CD8+ CD57+.</p></div>
<div><h4>Count</h4><p>LGL > 2 ×10⁹/L.</p></div>
<div><h4>Main issue</h4><p>Neutropenia.</p></div>
<div><h4>Link</h4><p>RA/Felty.</p></div>
<div><h4>Gene</h4><p>STAT3.</p></div>
<div><h4>Rx</h4><p>MTX/CYC/CsA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a peripheral film review at JDWNRH can identify LGLs; flow cytometry and clonality need referral; methotrexate is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>2–5% of chronic lymphoproliferative disorders (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic antigen stimulation + STAT3 activation → clonal cytotoxic cells; Fas-ligand mediated neutropenia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line agent choice.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Infections, fatigue, splenomegaly, arthritis, mouth ulcers.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reactive LGL (viral, post-transplant), Felty, drug neutropenia, MDS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, flow cytometry, TCR rearrangement, STAT3, RF/anti-CCP, marrow if PRCA.</li></ul>
` },

{ id: "staging", title: "LGL tool", html: `
<p>Enter counts: the tool suggests action.</p>
<div class="calc" data-calc="lglcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat when indicated; immunosuppression.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methotrexate")}; ${dr("cyclophosphamide")}; ${dr("ciclosporin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>RA patients: treat both with MTX.</li><li>Post-transplant: often reactive.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ANC 0.3, recurrent pneumonia", "Start MTX; G-CSF short term"],["Asymptomatic LGL 2.5", "Observe"],["Transfusion-dependent PRCA", "Cyclophosphamide or ciclosporin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe infections, transfusion dependence, rarely aggressive NK disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC 3–6 monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic neutropenia", [F.s("Film: LGL excess?"), F.a, F.d("Clonal on flow/TCR?"), F.b([["Yes", F.e("LGL leukaemia — treat if indicated")], ["No", F.e("Reactive/other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as drug neutropenia only", "Missed LGL", "Film + flow"],["Treating asymptomatic", "Toxicity", "Observe"],["Ignoring RA link", "Missed Felty overlap", "Check RF"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cytopenia?", "Neutropenia.")}
${qa("Intern/MO", "Associated disease?", "Rheumatoid arthritis.")}
${qa("Specialist", "First-line drug?", "Methotrexate (or cyclophosphamide/ciclosporin).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cheon H et al. LGL leukaemia review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7234906/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ASCO. LGL leukaemia advances (via search summary). <a href="https://ascopubs.org/doi/10.1200/EDBK_200689" target="_blank" rel="noopener">ASCO</a></li>
<li id="ref-3">MTX in T-LGL and STAT3 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5308661/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, first-line", "<span class='warn'>Search summary</span>", "Reviews"],["Indications, phenotype", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lglcalc"]], "qc")}
` }
]
});
