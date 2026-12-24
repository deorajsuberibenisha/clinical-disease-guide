/* Peripheral T-cell lymphomas (PTCL-NOS, angioimmunoblastic, ALCL) — NEW (batch N-331, 22 Dec 2026). Related: non-hodgkin-lymphoma, hodgkin-lymphoma, cutaneous-t-cell-lymphoma, extranodal-nk-t-cell-lymphoma, haemophagocytic-lymphohistiocytosis, neck-lump-adult, febrile-neutropenia, tumour-lysis-syndrome, leukaemia-lymphoma, burkitt-lymphoma. Sources (search summaries): PTCL reviews (PMC9447792, PMC11095871, PMC10690928 — 5-y OS ALK+ ALCL 80.2%, ALK− 44.7%, AITL 35.4%, NOS 25.4%; ALK+ with IPI ≥ 2 similar to ALK−); ECHELON-2 primary and 5-year update (BV-CHP median PFS 62.3 vs 23.8 months; 5-y PFS 51 vs 43%; ALCL-enriched); BV-CHP standard for ALCL, uncertainty for others; COMPLETE cohort (ASCT in CR1 improved OS/PFS, observational). AITL features, BIA-ALCL, CD30 testing recalled, marked. Calculator: ptclcalc. */
registerPage({
id: "peripheral-t-cell-lymphoma",
title: "Peripheral T-cell lymphomas (PTCL-NOS, angioimmunoblastic, ALCL)",
subtitle: "Aggressive mature T-cell lymphomas. Prognosis (via search summary): 5-year OS is ~80% for ALK+ ALCL, ~45% for ALK− ALCL, ~35% for AITL and ~25% for PTCL-NOS. Treatment (via search summary): ECHELON-2: brentuximab vedotin-CHP beat CHOP (median PFS 62 vs 24 months), especially in CD30+ ALCL; Best regimen for PTCL-NOS and AITL is uncertain; Autologous transplant in first remission is often considered (except ALK+ ALCL); Recalled: AITL: generalised lymphadenopathy, rash, autoimmune features, hypergammaglobulinaemia, EBV; Breast-implant ALCL; Excision biopsy, CD30 testing; Clinical trials;",
age: "Adults (60s); ALK+ ALCL younger", specs: ["onc","medicine"],
keywords: ["peripheral T cell lymphoma","PTCL NOS","angioimmunoblastic T cell lymphoma","anaplastic large cell lymphoma","ALK positive ALCL","CD30 brentuximab vedotin","ECHELON-2 BV-CHP","CHOP T cell lymphoma","autologous transplant first remission","breast implant ALCL","hypergammaglobulinaemia rash lymphadenopathy","T cell lymphoma prognosis"],
related: ["non-hodgkin-lymphoma","hodgkin-lymphoma","cutaneous-t-cell-lymphoma","extranodal-nk-t-cell-lymphoma","haemophagocytic-lymphohistiocytosis","neck-lump-adult","febrile-neutropenia","tumour-lysis-syndrome","leukaemia-lymphoma","burkitt-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Generalised lymphadenopathy with B symptoms, rash or autoimmune features and a biopsy showing a T-cell lymphoma needs subtype-specific care: check CD30 and ALK, treat CD30-positive disease (especially ALCL) with brentuximab vedotin-CHP, use CHOP-based therapy for others, and consider autologous transplant in first remission for fit patients except low-risk ALK-positive ALCL.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Types</h4><p>NOS, AITL, ALCL.</p></div>
<div><h4>Best</h4><p>ALK+ ALCL.</p></div>
<div><h4>Test</h4><p>CD30, ALK.</p></div>
<div><h4>CD30+</h4><p>BV-CHP.</p></div>
<div><h4>CR1</h4><p>Consider ASCT.</p></div>
<div><h4>Outlook</h4><p>Often poor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, T-cell markers and CD30/ALK need referral labs; treatment usually abroad; excise a whole node for diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~10–15% of NHL; more common in Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mature T cells; ALK fusion (NPM-ALK) in ALK+ ALCL; TFH phenotype in AITL.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ASCT in CR1.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nodes, B symptoms, rash, hepatosplenomegaly, effusions, autoimmune haemolysis (AITL).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hodgkin, B-cell lymphoma, TB, sarcoidosis, drug reaction (DRESS).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Excision biopsy, CD30/ALK, PET-CT, marrow, LDH, EBV, HIV/HBV.</li></ul>
` },

{ id: "staging", title: "PTCL tool", html: `
<p>Enter details: the tool suggests a pathway.</p>
<div class="calc" data-calc="ptclcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Subtype-specific; trials.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Brentuximab vedotin, CHOP components incl. ${dr("cyclophosphamide")}, ${dr("prednisolone")} (specialist); ${dr("allopurinol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Breast implant: seroma → CD30 cytology.</li><li>Elderly: reduced-intensity options.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ALK+ ALCL, young, low IPI", "BV-CHP; no routine ASCT"],["AITL with haemolysis", "Treat lymphoma; steroids"],["Relapse", "Trials, transplant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Relapse, infections, HLH.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology; PET at end of therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("T-cell lymphoma on biopsy", [F.s("CD30, ALK, stage"), F.a, F.d("CD30+ / ALCL?"), F.b([["Yes", F.e("BV-CHP")], ["No", F.e("CHOP-based; consider ASCT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Core biopsy only", "Misclassified", "Excision"],["No CD30 test", "Missed BV", "Test"],["AITL called autoimmune", "Delay", "Biopsy nodes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Best prognosis subtype?", "ALK+ ALCL.")}
${qa("Intern/MO", "Key marker for BV?", "CD30.")}
${qa("Specialist", "ECHELON-2 regimen?", "BV-CHP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PTCL review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9447792/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PTCL treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11095871/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ECHELON-2 5-year update (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34921960/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prognosis, ECHELON-2, ASCT", "<span class='warn'>Search summary</span>", "Reviews/trials"],["AITL, BIA-ALCL", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ptclcalc"]], "qc")}
` }
]
});
