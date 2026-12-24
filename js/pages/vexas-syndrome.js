/* VEXAS syndrome — NEW (batch N-352, 22 Dec 2026). Related: relapsing-polychondritis, sweet-syndrome, myelodysplastic-syndromes, adult-onset-still-disease, polyarteritis-nodosa, giant-cell-arteritis, fever-unknown-origin, schnitzler-syndrome, pure-red-cell-aplasia, vte-adult. Sources (search summaries): VEXAS reviews (Ann Hematol 2024 s00277-024-05942-2; PubMed 37950858; PMC11409618; Int J Hematol 2024 s12185-024-03799-9; Frontiers Immunol 2025; PMC12297003); Bruno et al. JACI 2023 / Update on VEXAS (Whiterose — fevers, chondritis, vasculitis, neutrophilic skin/lung inflammation, cytopenias, vacuoles; only 55% classical features); VEXAS current clinical, diagnostic and treatment approaches (PubMed 37662628 — steroids/csDMARDs inadequate; IL-6, JAK, azacitidine partial; HSCT curative, limited experience). Clinical clue, VTE, UBA1 testing recalled, marked. Calculator: vexascalc. */
registerPage({
id: "vexas-syndrome",
title: "VEXAS syndrome",
subtitle: "An acquired autoinflammatory syndrome, mainly in older men, caused by somatic UBA1 mutations in blood stem cells. Name: Vacuoles, E1 enzyme, X-linked, Autoinflammatory, Somatic (via search summary). Via search summary: Features: refractory fever, chondritis (relapsing polychondritis), Sweet-like neutrophilic dermatosis, vasculitis, lung inflammation, arthritis, macrocytic anaemia, cytopenias, myelodysplastic syndrome, vacuoles in marrow precursors; Steroids work but are hard to taper; conventional immunosuppressants usually fail; JAK inhibitors (ruxolitinib), IL-6 blockade and azacitidine give partial responses; Allogeneic stem cell transplant is potentially curative; Recalled: Clue: older man with macrocytosis, high CRP and \"multiple rheumatic diagnoses\"; Venous thrombosis is common; Diagnose by UBA1 sequencing of blood;",
age: "Men over 50 (rarely women)", specs: ["rheum","onc","medicine"],
keywords: ["VEXAS syndrome","UBA1 mutation","autoinflammatory older men","macrocytic anaemia inflammation","relapsing polychondritis","Sweet syndrome","myelodysplastic syndrome","marrow vacuoles","steroid dependent inflammation","ruxolitinib","azacitidine","allogeneic transplant"],
related: ["relapsing-polychondritis","sweet-syndrome","myelodysplastic-syndromes","adult-onset-still-disease","polyarteritis-nodosa","giant-cell-arteritis","fever-unknown-origin","schnitzler-syndrome","pure-red-cell-aplasia","vte-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older man with recurrent fevers, ear or nose cartilage inflammation, neutrophilic rash, lung infiltrates or vasculitis, plus macrocytic anaemia or low platelets and high CRP that relapses whenever steroids are tapered, may have VEXAS syndrome: request UBA1 genetic testing and a bone marrow examination (vacuoles, myelodysplasia), watch for venous thrombosis, and refer to rheumatology and haematology for steroid-sparing options (JAK inhibitor, IL-6 blockade, azacitidine) and transplant assessment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older men.</p></div>
<div><h4>Inflam</h4><p>Chondritis, Sweet.</p></div>
<div><h4>Blood</h4><p>Macrocytosis.</p></div>
<div><h4>Test</h4><p>UBA1.</p></div>
<div><h4>Steroids</h4><p>Dependent.</p></div>
<div><h4>Cure</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, UBA1 testing requires referral abroad; suspect it in older men with steroid-dependent inflammation and macrocytosis before labelling multiple separate diagnoses ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Described 2020; ~1 in 4,000 men over 50 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>UBA1 loss in myeloid cells → impaired ubiquitylation → inflammation, marrow failure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best steroid-sparing agent.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, auricular/nasal chondritis, skin, lung, eye inflammation, VTE, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Relapsing polychondritis, Sweet syndrome, PAN, GCA, MDS, infection, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (MCV), CRP, film; marrow; UBA1 sequencing.</li></ul>
` },

{ id: "staging", title: "VEXAS tool", html: `
<p>Enter features: the tool estimates suspicion.</p>
<div class="calc" data-calc="vexascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroids; steroid-sparing; transplant.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; JAK inhibitor, tocilizumab, azacitidine (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Transfusion-dependent: haematology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Can't taper below 20 mg pred", "Steroid-sparing agent"],["Unprovoked VTE", "Anticoagulate"],["Fit younger patient", "Transplant assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, VTE, MDS progression, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly initially.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older man, refractory inflammation", [F.s("MCV, platelets, CRP"), F.a, F.d("Macrocytosis + inflammation?"), F.b([["Yes", F.e("UBA1 test, marrow")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Multiple separate diagnoses", "Missed unifying", "Think VEXAS"],["Ignoring macrocytosis", "Missed clue", "Check MCV"],["Long steroids only", "Toxicity", "Specialist"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "UBA1.")}
${qa("Intern/MO", "Typical patient?", "Older man.")}
${qa("Specialist", "Curative?", "Allogeneic HSCT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">VEXAS current approaches (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37662628/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">VEXAS review 2024 (via search summary). <a href="https://link.springer.com/article/10.1007/s00277-024-05942-2" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">VEXAS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11409618/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Prevalence, VTE", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vexascalc"]], "qc")}
` }
]
});
