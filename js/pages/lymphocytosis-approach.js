/* Lymphocytosis: approach in adults — NEW (batch N-234, 22 Dec 2026). Related: chronic-lymphocytic-leukaemia, infectious-mononucleosis, pertussis, non-hodgkin-lymphoma, leukaemia-lymphoma, fbc-interpretation, peripheral-blood-film, leukocytosis-approach, lymphopenia-approach, splenomegaly-approach. Sources (search summaries): Review (PMC7493108/StatPearls NBK549819): adult lymphocytosis &gt; 4000/µL; flow cytometry if neoplastic suspected, abnormal lymphocyte morphology (monomorphic) suspicious; sustained adult lymphocytosis often neoplastic, children more often reactive; Kingston HSC pathway: lymphocytosis &gt; 5 ×10⁹/L needs further investigation, reactive likely polyclonal, rarely &gt; 30 ×10⁹/L; prospective study ≥ 50 y (PubMed 31165137): no clones &lt; 75 y with counts &lt; 4.4 — flow cytometry from 4.4 (&lt; 75 y) and 4.0 (≥ 75 y); MBL (PubMed 20008229, 25179641): clonal B &lt; 5 ×10⁹/L, low-count MBL ~5% of adults &gt; 40; 2008 iwCLL threshold B-cell count; non-CLL phenotype or T-cell clone → CT, marrow, molecular; CAP lymphoid disorders. Reactive cause list, MBL progression rate, urgent features, CLL management recalled, marked. Calculator: lymphcalc. */
registerPage({
id: "lymphocytosis-approach",
title: "Lymphocytosis: approach in adults",
subtitle: "Lymphocytosis is an absolute lymphocyte count above 4 ×10⁹/L in adults (higher normal values in children). Reactive (polyclonal) causes, often transient: Viral infections: EBV (atypical lymphocytes), CMV, hepatitis, HIV seroconversion; Pertussis (very high counts in children), TB, brucellosis, toxoplasmosis; Stress lymphocytosis (trauma, MI, sickle crisis), post-splenectomy, smoking, drugs, thyrotoxicosis; Clonal causes: CLL: B-cell count ≥ 5 ×10⁹/L with the typical phenotype (CD5, CD23, weak sIg) on flow cytometry (iwCLL); Monoclonal B-lymphocytosis (MBL): clonal B cells under 5 ×10⁹/L with no lymphadenopathy or organomegaly. Present in about 5% of over-40s. Monitor yearly; about 1–2% a year progress; Other lymphoproliferative disorders: mantle cell lymphoma, splenic marginal zone lymphoma, hairy cell leukaemia, T-LGL, Sézary, ATLL (HTLV-1); Approach: Repeat FBC and film in 4–6 weeks if the patient is well and the film looks reactive; Flow cytometry if persistent (over 3 months, or over about 4.4–5 ×10⁹/L in older adults), or if the film shows smear cells or abnormal lymphocytes. Also if there are lymph nodes, splenomegaly, cytopenias, B symptoms, or a very high count; Rarely over 30 ×10⁹/L if reactive; Urgent referral: lymphocytes over 30 with cytopenias, bulky lymphadenopathy, B symptoms, hyperviscosity, or blasts. Most early CLL needs observation only (treat when iwCLL active-disease criteria are met). Give vaccines (not live), and watch for infections and autoimmune cytopenias.",
age: "Adults", specs: ["medicine","onc"],
keywords: ["lymphocytosis","absolute lymphocyte count","reactive lymphocytosis","atypical lymphocytes","monoclonal B lymphocytosis","MBL","CLL diagnosis 5 x10^9","flow cytometry lymphocytosis","smear cells","pertussis lymphocytosis","EBV lymphocytosis","lymphoproliferative disorder"],
related: ["chronic-lymphocytic-leukaemia","infectious-mononucleosis","pertussis","non-hodgkin-lymphoma","leukaemia-lymphoma","fbc-interpretation","peripheral-blood-film","leukocytosis-approach","lymphopenia-approach","splenomegaly-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lymphocytes &gt; 4 ×10⁹/L: usually reactive (viral) if transient with a reactive film; persistent or abnormal-film lymphocytosis in adults → flow cytometry; clonal B ≥ 5 = CLL, &lt; 5 without nodes = MBL; reactive counts rarely exceed 30.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Threshold</h4><p>&gt; 4 ×10⁹/L.</p></div>
<div><h4>Reactive</h4><p>Viral, transient.</p></div>
<div><h4>Persistent</h4><p>Flow cytometry.</p></div>
<div><h4>CLL</h4><p>Clonal B ≥ 5.</p></div>
<div><h4>MBL</h4><p>&lt; 5, no nodes.</p></div>
<div><h4>Reactive max</h4><p>Rarely &gt; 30.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Flow cytometry is limited in Bhutan — repeat the FBC and film, examine for nodes and spleen, and refer persistent unexplained lymphocytosis with an abnormal film to JDWNRH haematology or abroad via the referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distinguish reactive from clonal ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Polyclonal T/B expansion in infection vs clonal proliferation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Threshold for flow cytometry 4.0–5.0.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever/sore throat (viral); nodes, spleen, B symptoms (clonal).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral, pertussis, stress, CLL/MBL, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC, film, EBV/CMV/HIV serology.</li><li>Flow cytometry; LDH, DAT, immunoglobulins; CT if clonal non-CLL.</li></ul>
` },

{ id: "staging", title: "Lymphocytosis tool", html: `
<p>Enter count and tick features: the tool suggests next steps.</p>
<div class="calc" data-calc="lymphcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reactive: treat cause, repeat FBC.${r(2)}</li><li>Clonal: haematology; watch and wait for early CLL.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None for reactive lymphocytosis; CLL treatment is specialist.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: higher normal counts; pertussis.</li><li>Older adults: MBL common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lymph 6.5, age 68, smear cells, well", "Flow cytometry — likely CLL/MBL"],["Lymph 7, sore throat, atypical cells", "EBV serology, repeat in 6 weeks"],["Lymph 45, Hb 85, platelets 60", "Urgent haematology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infections, autoimmune haemolysis, Richter transformation (CLL).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MBL: FBC yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lymphocytosis", [F.s("Repeat FBC and film"), F.a, F.d("Persistent/abnormal film?"), F.b([["Yes", F.e("Flow cytometry")], ["No", F.e("Reactive — treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Flow cytometry in obvious viral illness", "Waste", "Repeat first"],["Ignoring persistent lymphocytosis in elderly", "Missed CLL", "Flow"],["Live vaccines in CLL", "Infection", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Viral infection.")}
${qa("Intern/MO", "CLL threshold?", "Clonal B ≥ 5 ×10⁹/L.")}
${qa("Specialist", "MBL definition?", "Clonal B &lt; 5, no nodes or organomegaly.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lymphocytosis review (PMC7493108) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7493108" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Kingston HSC lymphocytosis pathway (via search summary). <a href="https://kingstonhsc.ca/media/16144/download" target="_blank" rel="noopener">KHSC</a></li>
<li id="ref-3">Lymphocytosis thresholds for flow cytometry (PubMed 31165137) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31165137/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, MBL/CLL, flow indications", "<span class='warn'>Search summary</span>", "Reviews/pathway"],["Reactive causes, urgent features, CLL care", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lymphcalc"]], "qc")}
` }
]
});
