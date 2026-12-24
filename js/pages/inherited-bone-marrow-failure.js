/* Inherited bone marrow failure syndromes — NEW (batch N-295, 22 Dec 2026). Related: pancytopenia-aplastic, myelodysplastic-syndromes, leukaemia-lymphoma, short-stature, anaemia-child, neutropenia-approach, thrombocytopenia-approach, transfusion-adult, oral-cancer, ild-adult. Sources (search summaries): Fanconi anaemia diagnosis reviews (PMC3368163 chromosomal breakage analysis — DEB preferred; false positives with Nijmegen/Roberts/Warsaw; gene testing after positive); clinical FA review (overlap with DC, DBA, SDS, SCN, TAR; ~80% referred negative, mostly acquired aplastic anaemia; ~800-fold AML risk at 5–15 years; HSCT only cure). DBA, DC, SDS details, androgen therapy and surveillance schedules recalled, marked. Calculator: ibmfcalc. */
registerPage({
id: "inherited-bone-marrow-failure",
title: "Inherited bone marrow failure syndromes",
subtitle: "Genetic disorders causing cytopenias, physical anomalies and cancer predisposition. Fanconi anaemia (FA; DNA repair defect): Short stature, thumb or radial ray anomalies, café-au-lait spots, renal anomalies, microcephaly; Progressive pancytopenia, typically by age 5–10; About 800-fold increased AML risk (mostly at age 5–15), plus head and neck and anogenital squamous cell cancers (via search summary); Diagnosis: DEB (or mitomycin C) chromosomal breakage test, then FA gene testing; Diamond–Blackfan anaemia (recalled): red cell aplasia in infancy (macrocytic anaemia, reticulocytopenia, raised eADA), with thumb anomalies, cleft palate and short stature. Steroid-responsive in about 80%; transfusions with iron chelation. Dyskeratosis congenita (telomere disorder, recalled): the triad of nail dystrophy, reticular skin pigmentation and oral leukoplakia, with marrow failure, pulmonary fibrosis, liver disease and cancer. Others: Shwachman–Diamond syndrome (neutropenia plus pancreatic insufficiency), severe congenital neutropenia, congenital amegakaryocytic thrombocytopenia, and TAR syndrome. About 80% of patients referred for FA testing because of marrow failure are negative, and most have acquired aplastic anaemia (via search summary). Management (recalled): Supportive: transfusions (irradiated, leucodepleted; avoid family donors if HSCT is planned), iron chelation, G-CSF for SCN, androgens (danazol/oxymetholone) in FA and DC; Allogeneic HSCT is the only cure for marrow failure in FA (via search summary). FA requires reduced-intensity conditioning because of chemo and radiation sensitivity; Cancer surveillance: annual marrow for MDS/AML; regular head and neck examination (FA); gynaecological screening; HPV vaccination; avoid smoking, alcohol and unnecessary radiation; Genetic counselling and sibling testing;",
age: "Children (some present in adulthood)", specs: ["paeds","onc"],
keywords: ["inherited bone marrow failure","Fanconi anaemia DEB test","chromosomal breakage mitomycin C","thumb radial ray anomalies pancytopenia","Diamond-Blackfan anaemia red cell aplasia","dyskeratosis congenita nail leukoplakia pigmentation","telomere disorder pulmonary fibrosis","Shwachman-Diamond pancreatic insufficiency","severe congenital neutropenia G-CSF","AML risk Fanconi surveillance","allogeneic HSCT reduced intensity Fanconi","head and neck SCC Fanconi"],
related: ["pancytopenia-aplastic","myelodysplastic-syndromes","leukaemia-lymphoma","short-stature","anaemia-child","neutropenia-approach","thrombocytopenia-approach","transfusion-adult","oral-cancer","ild-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cytopenias in a child with short stature, thumb or radial anomalies, café-au-lait spots, nail dystrophy, leukoplakia or pancreatic insufficiency suggest an inherited marrow failure syndrome — test chromosomal breakage (Fanconi), eADA (Diamond–Blackfan) or telomere length (dyskeratosis congenita), give careful supportive care, refer for HSCT (reduced intensity in Fanconi), and set up lifelong cancer surveillance.${r(1,2)}</p>
<div class="glance">
<div><h4>FA</h4><p>Thumbs, DEB.</p></div>
<div><h4>DBA</h4><p>Red cell aplasia.</p></div>
<div><h4>DC</h4><p>Nails, leukoplakia.</p></div>
<div><h4>SDS</h4><p>Pancreas.</p></div>
<div><h4>Cure</h4><p>HSCT.</p></div>
<div><h4>Watch</h4><p>AML, SCC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Children in Bhutan with unexplained pancytopenia and limb anomalies should be referred to JDWNRH paediatric haematology; chromosomal breakage testing and HSCT require referral abroad through the medical referral board — avoid unnecessary family-donor transfusions ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, but important to distinguish from acquired aplasia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>DNA repair (FA), ribosome biogenesis (DBA), telomere maintenance (DC) defects.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Androgen use; HSCT timing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pallor, bleeding, infections, anomalies.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acquired aplastic anaemia, MDS, leukaemia, PNH, viral suppression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, retics, HbF, MCV, marrow, DEB test, eADA, telomere length, genetics, renal US, echo.</li></ul>
` },

{ id: "staging", title: "Marrow failure syndrome tool", html: `
<p>Tick features: the tool suggests syndrome and tests.</p>
<div class="calc" data-calc="ibmfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, HSCT, surveillance.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")} (DBA); danazol; G-CSF; iron chelation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: DC may present with pulmonary fibrosis.</li><li>Pregnancy: specialist care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child 7, pancytopenia, absent thumb", "DEB test — FA"],["Infant macrocytic anaemia, low retics", "DBA — eADA, steroids after 1 year"],["Young adult, IPF, early grey hair, cytopenias", "Telomere disorder"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AML, MDS, SCC, iron overload, transplant toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong haematology and cancer surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Childhood cytopenia", [F.s("Exam for anomalies"), F.a, F.d("Anomalies/family history?"), F.b([["Yes", F.e("DEB, eADA, telomere, genetics")], ["No", F.e("Acquired aplasia/leukaemia work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Standard conditioning in FA", "Fatal toxicity", "Reduced intensity"],["Family-donor transfusions", "Sensitisation", "Avoid if HSCT planned"],["No SCC surveillance", "Late cancers", "Head/neck checks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "FA diagnostic test?", "DEB chromosomal breakage.")}
${qa("Intern/MO", "DC triad?", "Nail dystrophy, reticular pigmentation, leukoplakia.")}
${qa("Specialist", "Why reduced-intensity HSCT in FA?", "DNA repair defect — chemo sensitivity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chromosomal breakage analysis in FA (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3368163/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">FA clinical review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1735271/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FA diagnosis, AML risk, HSCT", "<span class='warn'>Search summary</span>", "Reviews"],["DBA, DC, SDS, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ibmfcalc"]], "qc")}
` }
]
});
