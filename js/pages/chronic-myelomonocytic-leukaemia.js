/* Chronic myelomonocytic leukaemia (CMML) — NEW (batch N-330, 22 Dec 2026). Related: myelodysplastic-syndromes, myelofibrosis, chronic-myeloid-leukaemia, acute-myeloid-leukaemia, leukocytosis-approach, splenomegaly-approach, pancytopenia-aplastic, transfusion-adult, febrile-neutropenia, eosinophilia-approach. Sources (search summaries): CMML reviews (PMC12378909 Br J Haematol 2025; PMC10972715 — WHO 2022 monocytes > 0.5 ×10⁹/L; PMC9244829 Haematologica How I diagnose and treat; PubMed 40556336 Clinical management state of the art — limited options, allo-SCT only cure; CPSS 4 tiers; MP vs MD at WBC 13); PMC11096042. Reactive exclusions, hydroxyurea, HMA, AML transformation recalled, marked. Calculator: cmmlcalc. */
registerPage({
id: "chronic-myelomonocytic-leukaemia",
title: "Chronic myelomonocytic leukaemia (CMML)",
subtitle: "A myelodysplastic/myeloproliferative neoplasm with persistent monocytosis in older adults (via search summary). WHO 2022 diagnosis (via search summary): Monocytes ≥ 0.5 ×10⁹/L (previously ≥ 1) and ≥ 10% of white cells; Myelodysplastic type (WBC < 13) vs myeloproliferative type (≥ 13); Risk scoring (via search summary): CPSS/CPSS-Mol in 4 tiers. Treatment (via search summary): allogeneic transplant is the only cure (for intermediate-2/high risk); other treatments are limited. Recalled: Exclude reactive monocytosis (TB, infection, recovery from marrow suppression), CML (BCR-ABL) and PDGFR rearrangements; Hydroxyurea for proliferative symptoms; Hypomethylating agents (azacitidine, decitabine) for higher-risk disease; Supportive transfusion; Transformation to AML in 15–30%;",
age: "Older adults (70s)", specs: ["onc","medicine"],
keywords: ["chronic myelomonocytic leukaemia","CMML","persistent monocytosis","MDS MPN overlap","WHO 2022 CMML criteria","CPSS score","myeloproliferative CMML","hydroxyurea CMML","azacitidine hypomethylating","allogeneic transplant CMML","AML transformation","reactive monocytosis TB"],
related: ["myelodysplastic-syndromes","myelofibrosis","chronic-myeloid-leukaemia","acute-myeloid-leukaemia","leukocytosis-approach","splenomegaly-approach","pancytopenia-aplastic","transfusion-adult","febrile-neutropenia","eosinophilia-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent monocytosis (≥ 0.5 ×10⁹/L and ≥ 10% of white cells for at least 3 months) in an older adult, with cytopenias or splenomegaly and no reactive cause, suggests CMML: confirm with marrow, cytogenetics and molecular testing (exclude BCR-ABL), stratify with CPSS, use hydroxyurea for proliferative disease, hypomethylating agents for higher-risk disease, and consider allogeneic transplant — the only cure — in fit patients.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Blood</h4><p>Monocytes ≥ 0.5.</p></div>
<div><h4>Exclude</h4><p>Reactive, CML.</p></div>
<div><h4>Types</h4><p>MD vs MP.</p></div>
<div><h4>Risk</h4><p>CPSS.</p></div>
<div><h4>Treat</h4><p>HU, HMA.</p></div>
<div><h4>Cure</h4><p>Allo-SCT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TB is a common cause of monocytosis — exclude it; bone marrow is done at JDWNRH; molecular testing and transplant need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.4 per 100 000/year; male predominance (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal haematopoiesis with TET2, SRSF2, ASXL1 mutations; RAS pathway in MP type.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Monocyte threshold change in WHO 2022 vs ICC.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, infections, bleeding, splenomegaly, B symptoms, skin infiltrates.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reactive monocytosis, CML, MDS, AML with monocytic differentiation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC + film over 3 months, marrow, cytogenetics, NGS panel, BCR-ABL, infection screen.</li></ul>
` },

{ id: "staging", title: "CMML tool", html: `
<p>Enter details: the tool checks criteria.</p>
<div class="calc" data-calc="cmmlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-adapted; supportive care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Hydroxyurea, azacitidine (specialist); ${dr("allopurinol")}; transfusion support.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail elderly: supportive care focus.</li><li>Fit, higher risk: transplant referral early.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Monocytes 1.2, febrile, weight loss", "Exclude TB first"],["WBC 40, big spleen", "Hydroxyurea"],["Blasts rising", "HMA; transplant assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AML transformation, infection, bleeding, transfusion iron overload.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC every 1–3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent monocytosis", [F.s("Exclude reactive; film"), F.a, F.d("Clonal (marrow/NGS)?"), F.b([["Yes", F.e("CMML: CPSS-guided care")], ["No", F.e("Treat cause; monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring monocytosis", "Delayed diagnosis", "Repeat FBC"],["Missing TB", "Wrong label", "Infection screen"],["No BCR-ABL", "Missed CML", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key blood finding?", "Persistent monocytosis.")}
${qa("Intern/MO", "Only cure?", "Allogeneic transplant.")}
${qa("Specialist", "WBC cut-off MP vs MD?", "13 ×10⁹/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CMML review 2025 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12378909/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WHO 2022 CMML cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10972715/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Clinical management of CMML (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40556336/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, CPSS, transplant", "<span class='warn'>Search summary</span>", "Reviews"],["HU, HMA, exclusions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cmmlcalc"]], "qc")}
` }
]
});
