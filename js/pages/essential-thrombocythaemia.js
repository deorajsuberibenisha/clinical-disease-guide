/* Essential thrombocythaemia — NEW (batch N-179, 22 Dec 2026). Related: mpn-polycythaemia, myelofibrosis, fbc-interpretation, anaemia-adult, splenectomy-asplenia, vte-adult, stroke-adult, erythromelalgia, budd-chiari-syndrome, chronic-myeloid-leukaemia. Sources (search summaries): Tefferi A, et al. ET: 2024 update (PubMed 38269572): IPSET-thrombosis — very low (≤ 60, no thrombosis, JAK2 wild-type), low (same, JAK2 mutated), intermediate (&gt; 60, no thrombosis, JAK2 wild-type), high (thrombosis history or &gt; 60 with JAK2). WHO 2016 criteria (PMC7780200, StatPearls NBK539709, MSD): 4 major (platelets ≥ 450, marrow megakaryocyte proliferation, not meeting other myeloid neoplasm, JAK2/CALR/MPL) + minor (clonal marker or no reactive cause); workup JAK2 then BCR::ABL1, then CALR/MPL; ~80% driver mutation; CALR/MPL higher MF progression, JAK2 thrombosis. Aspirin for low/intermediate (twice daily in CALR... debated), hydroxycarbamide for high risk, avoid aspirin if platelets &gt; 1000–1500 (AvWS), interferon in pregnancy/young, anagrelide second line recalled, marked. Calculator: etcheck. */
registerPage({
id: "essential-thrombocythaemia",
title: "Essential thrombocythaemia",
subtitle: "Essential thrombocythaemia is a myeloproliferative neoplasm with a persistently high platelet count (450 × 10⁹/L or more). JAK2, CALR or MPL mutations are present in about 80% of cases. The main risks are thrombosis and bleeding, the latter with very high platelets from acquired von Willebrand syndrome. Reactive thrombocytosis is far commoner and must be excluded first: iron deficiency, infection, inflammation, cancer, and loss of the spleen. Risk-stratify with IPSET-thrombosis. Low-risk patients usually take aspirin, and high-risk patients (over 60, or previous thrombosis) need cytoreduction with hydroxycarbamide.",
age: "Adults 50–60 years; second peak in young women", specs: ["onc","medicine"],
keywords: ["essential thrombocythaemia","essential thrombocytosis","ET","high platelet count","JAK2 V617F","CALR mutation","MPL","IPSET-thrombosis","reactive thrombocytosis","acquired von Willebrand","hydroxycarbamide","anagrelide"],
related: ["mpn-polycythaemia","myelofibrosis","fbc-interpretation","anaemia-adult","splenectomy-asplenia","vte-adult","stroke-adult","erythromelalgia","budd-chiari-syndrome","chronic-myeloid-leukaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exclude reactive thrombocytosis and CML (BCR::ABL1);${r(2)} IPSET-thrombosis guides therapy;${r(1)} ~80% have JAK2/CALR/MPL.${r(2)}</p>
<div class="glance">
<div><h4>Platelets</h4><p>≥ 450.</p></div>
<div><h4>Exclude</h4><p>Iron, infection, cancer.</p></div>
<div><h4>Genes</h4><p>JAK2, CALR, MPL.</p></div>
<div><h4>Risk</h4><p>IPSET-t.</p></div>
<div><h4>Low</h4><p>Aspirin.</p></div>
<div><h4>High</h4><p>Hydroxycarbamide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most high platelet counts in Bhutan are reactive (iron deficiency, infection, TB) — check ferritin, CRP and repeat FBC after treatment before referring ${LB.loc()}. JAK2 testing may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Median survival near normal in low-risk; transformation to myelofibrosis or AML is uncommon ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal megakaryocyte proliferation driven by JAK-STAT activation.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Aspirin dosing in CALR-mutated and very-low-risk patients; cytoreduction thresholds vary.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often incidental; vasomotor symptoms (headache, erythromelalgia, visual), arterial/venous thrombosis (including Budd–Chiari), bleeding with extreme counts, mild splenomegaly; pregnancy loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reactive thrombocytosis, CML, PV (masked by iron deficiency), prefibrotic myelofibrosis, MDS with del(5q).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC, film, ferritin, CRP, ESR.</li><li>JAK2 V617F, BCR::ABL1; then CALR, MPL.${r(2)}</li><li>Marrow biopsy for confirmation/prefibrotic MF; vWF activity if platelets &gt; 1000.</li></ul>
` },

{ id: "staging", title: "ET risk tool", html: `
<p>Enter values and tick features: the tool gives IPSET-thrombosis group and management.</p>
<div class="calc" data-calc="etcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Control CV risk factors (smoking, BP, lipids, diabetes).</li><li>Very low/low/intermediate: low-dose aspirin (observation acceptable in very low risk without symptoms) ${LB.exp()}.</li><li>High risk: aspirin + hydroxycarbamide; interferon (young/pregnancy); anagrelide second-line.${r(1)}</li><li>Platelets &gt; 1000–1500: check acquired von Willebrand before aspirin.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; hydroxycarbamide, interferon, anagrelide (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: aspirin, LMWH postpartum if high risk; interferon if cytoreduction needed.</li><li>Surgery: plan antiplatelet/thrombosis prophylaxis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 650, ferritin 6", "Iron deficiency — treat, repeat FBC"],["70-year-old JAK2+ with prior stroke", "High risk — aspirin + hydroxycarbamide"],["Platelets 1600 with gum bleeding", "Acquired vWD — avoid aspirin, cytoreduce"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thrombosis, bleeding, myelofibrosis, AML, pregnancy complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC every 3–6 months; thrombosis/bleeding review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Platelets ≥ 450 persistently", [F.s("Ferritin, CRP, film, repeat"), F.a, F.d("Reactive cause found?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("JAK2/BCR::ABL1/CALR/MPL → haematology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling reactive thrombocytosis as ET", "Unneeded treatment", "Exclude causes"],["Missing CML", "Wrong therapy", "BCR::ABL1"],["Aspirin with extreme platelets", "Bleeding", "Check vWF"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of high platelets?", "Reactive (iron deficiency, infection, inflammation).")}
${qa("Intern/MO", "Driver mutations?", "JAK2, CALR, MPL.")}
${qa("Specialist", "High risk in IPSET-t?", "Previous thrombosis or age &gt; 60 with JAK2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tefferi A, et al. Essential thrombocythemia: 2024 update (PubMed 38269572) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38269572/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ET diagnosis and WHO criteria review (PMC7780200) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7780200" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls. Essential thrombocythemia (NBK539709) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK539709" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO criteria, IPSET-t, mutations", "<span class='warn'>Search summary</span>", "Tefferi 2024"],["Treatment by risk, AvWS threshold", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "etcheck"]], "qc")}
` }
]
});
