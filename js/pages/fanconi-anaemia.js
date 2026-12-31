/* Fanconi anaemia — NEW (batch N-405, 22 Dec 2026). Related: inherited-bone-marrow-failure, pancytopenia-aplastic, congenital-hand-differences, short-stature, myelodysplastic-syndromes, acute-myeloid-leukaemia, oral-cancer, hpv-vaccination, leukaemia-lymphoma, genetic-counselling. Sources (search summaries): GeneReviews Fanconi anemia (NBK1401 — DEB/MMC breakage, consensus criteria 2014/2020, mosaicism, fibroblast testing); Curr Protoc Hum Genet (PMC4408609 — DEB preferred); Anemia (PMC3368163 — Roberts/Warsaw positives, most marrow failure referrals negative); clinical summary (physical anomalies ~75%). Inheritance/genes, specific features, age of marrow failure, cancer spectrum, HSCT/androgens/eltrombopag, surveillance and radiation/alkylator sensitivity recalled, marked. Calculator: facalc. */
registerPage({
id: "fanconi-anaemia",
title: "Fanconi anaemia",
subtitle: "GeneReviews NBK1401 and reviews (via search summary): diagnosis established by increased chromosome breakage and radial forms on lymphocyte cytogenetic testing with diepoxybutane (DEB) and/or mitomycin C (MMC) — DEB has highest sensitivity/specificity; consensus diagnostic criteria 2014, updated 2020; mosaicism/reversion can cause false negatives — test skin fibroblasts; Roberts and Warsaw breakage syndromes can also be positive; physical abnormalities in about 75% but absence does not exclude FA; most children referred with marrow failure test negative; positive result prompts FA gene testing. Recalled: mostly autosomal recessive (FANCA commonest), FANCB X-linked; features — short stature, café-au-lait spots, radial ray defects (absent/abnormal thumbs, radius), microcephaly, small eyes, kidney anomalies, hypogonadism; marrow failure typically ages 5–10; high risk of AML/MDS and squamous cell cancers of head/neck and anogenital region at young age; management — HSCT (reduced-intensity, no radiation, matched donor), androgens (oxymetholone/danazol), transfusion, eltrombopag; cancer surveillance — yearly marrow, frequent oral exams from age 10, gynaecological screening, HPV vaccination; avoid radiation and alkylating agents (extreme sensitivity); limit alcohol and tobacco.",
age: "Children (marrow failure 5–10 years); adults (cancers)", specs: ["paeds","onc","medicine"],
keywords: ["fanconi anaemia","fanconi anemia","chromosome breakage test","deb test","radial ray anomaly anaemia","absent thumb pancytopenia","inherited aplastic anaemia","fanca","bone marrow failure child thumb"],
related: ["inherited-bone-marrow-failure","pancytopenia-aplastic","congenital-hand-differences","short-stature","myelodysplastic-syndromes","acute-myeloid-leukaemia","oral-cancer","hpv-vaccination","leukaemia-lymphoma","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with low blood counts plus short stature, café-au-lait spots, thumb or forearm (radial) defects, small head or kidney anomalies should have a chromosome breakage test (DEB/MMC) for Fanconi anaemia — an inherited DNA repair disorder that leads to bone marrow failure and very early cancers; confirmed patients need haematology care, stem cell transplant planning (with reduced-intensity regimens), lifelong head-neck and genital cancer surveillance, HPV vaccination, and strict avoidance of unnecessary radiation and alkylating drugs.${r(1,2)}</p>
<div class="glance">
<div><h4>Blood</h4><p>Marrow failure.</p></div>
<div><h4>Body</h4><p>Thumbs, radius.</p></div>
<div><h4>Test</h4><p>DEB breakage.</p></div>
<div><h4>Cancer</h4><p>AML, SCC.</p></div>
<div><h4>Treat</h4><p>HSCT.</p></div>
<div><h4>Avoid</h4><p>Radiation, alkylators.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with pancytopenia and thumb or forearm anomalies should be referred to JDWNRH paediatric haematology; breakage testing and transplant require referral abroad; avoid repeated X-rays/CT where possible and offer HPV vaccination ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 100,000–250,000 births; commonest inherited bone marrow failure syndrome (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defects in the FA/BRCA pathway impair repair of DNA interstrand cross-links, causing chromosomal instability, stem cell loss and cancer.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>DEB alone vs DEB plus MMC testing varies between centres.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short stature, café-au-lait/hypopigmented spots, microcephaly, microphthalmia.</li><li>Radial ray anomalies (thumb absent, hypoplastic, extra), kidney malformations, hypogonadism.</li><li>Progressive cytopenias (often macrocytosis first), infections, bleeding.</li><li>About a quarter have no physical anomalies.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acquired aplastic anaemia", "Normal breakage test"],["Dyskeratosis congenita", "Nail dystrophy, leukoplakia, short telomeres"],["Diamond–Blackfan anaemia", "Red cell aplasia only, thumb anomalies"],["TAR syndrome", "Absent radius with thumbs present, low platelets"],["Shwachman–Diamond", "Pancreatic insufficiency, neutropenia"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, MCV, HbF, blood film; bone marrow.</li><li>Chromosome breakage (DEB/MMC) on lymphocytes; fibroblasts if mosaic suspected; FA gene panel.</li><li>Renal ultrasound, hand/forearm X-ray, hearing, endocrine tests; HLA typing of siblings.</li></ul>
` },

{ id: "staging", title: "Fanconi anaemia tool", html: `
<p>Tick the findings: the tool suggests testing and care.</p>
<div class="calc" data-calc="facalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Haematology/transplant centre: HSCT with reduced-intensity, radiation-free conditioning.${r(1,2)}</li><li>Bridging: transfusions, androgens, eltrombopag; ${dr("blood_products")} irradiated and leukodepleted.</li><li>Cancer surveillance: yearly marrow, oral exams every 6 months from age 10, gynaecological screening; HPV vaccine.</li><li>Avoid radiation, alkylating agents, alcohol, tobacco.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Androgens: liver toxicity, virilisation — monitor.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Siblings: test before considering as donors.</li><li>Adults: high risk of head-neck squamous cancer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with absent thumb and low platelets", "DEB test"],["FA patient with mouth ulcer not healing", "Biopsy — SCC risk"],["Cancer treatment needed", "Reduced doses; avoid radiation where possible"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Marrow failure, AML/MDS, squamous cancers, infertility, transplant complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong multidisciplinary follow-up and cancer surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with cytopenia ± anomalies", [F.s("Chromosome breakage (DEB/MMC)"), F.a, F.d("Increased breakage?"), F.b([["Yes", F.e("FA: genes, HSCT planning, surveillance")], ["No", F.e("Other marrow failure causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as acquired aplastic anaemia", "Toxic conditioning", "Breakage test first"],["Standard chemo/radiation doses", "Severe toxicity", "FA-specific protocols"],["Missing mosaicism", "False negative", "Fibroblast testing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key diagnostic test?", "Chromosome breakage with DEB/MMC.")}
${qa("Intern/MO", "Typical skeletal anomaly?", "Radial ray (thumb/radius) defects.")}
${qa("Specialist", "Cancers to monitor?", "AML/MDS and head-neck/anogenital squamous cell carcinoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Fanconi anemia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1401/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Diagnosis of Fanconi anemia: chromosomal breakage analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4408609" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic testing, pitfalls, anomalies frequency", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Genes, cancers, treatment, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "facalc"]], "qc")}
` }
]
});
