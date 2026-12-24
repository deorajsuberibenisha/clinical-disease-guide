/* Diamond-Blackfan anaemia (DBA) syndrome — NEW (batch N-322, 22 Dec 2026). Related: inherited-bone-marrow-failure, anaemia-child, pancytopenia-aplastic, transfusion-adult, beta-thalassaemia, long-term-steroid-therapy, genetic-counselling, wilson-haemochromatosis, haemolytic-anaemia, childhood-solid-tumours. Sources (search summaries): Wlodarski MW et al. Diagnosis, treatment, and surveillance of Diamond-Blackfan anaemia syndrome: international consensus statement (Lancet Haematol 2024;11:e368–e382; PubMed 38697731 — simplified criteria; DBA syndrome term; prednisone max 0.3 mg/kg/d; pre-transfusion Hb 9–10 g/dL; early aggressive chelation; broadened HSCT; surveillance incl early colorectal screening); Vlachos A et al. 2008 consensus (PMC2654478). Presentation, eADA, anomalies, steroid timing, remission, malignancy spectrum recalled, marked. Calculator: dbacalc. */
registerPage({
id: "diamond-blackfan-anaemia",
title: "Diamond-Blackfan anaemia (DBA) syndrome",
subtitle: "A congenital pure red cell aplasia from ribosomal protein gene defects, presenting in infancy with macrocytic anaemia and reticulocytopenia (recalled). Recalled features: congenital anomalies (craniofacial, thumb, cardiac, genitourinary); raised erythrocyte adenosine deaminase (eADA); predisposition to MDS/AML and solid tumours. 2024 international consensus (via search summary): New simplified diagnostic criteria; the term \"DBA syndrome\" includes presentation without anaemia; Maximum prednisone maintenance 0.3 mg/kg/day; Pre-transfusion Hb threshold 9–10 g/dL at all ages; Early, aggressive iron chelation; Broader HSCT indications; Systematic surveillance, including early colorectal cancer screening; Recalled: transfuse in the first year, delaying steroids until about 12 months; about 20% enter spontaneous remission; genetic testing for donor selection.",
age: "Infants (diagnosis < 1 year)", specs: ["paeds","onc"],
keywords: ["Diamond-Blackfan anaemia","congenital pure red cell aplasia","macrocytic anaemia infant reticulocytopenia","ribosomal protein RPS19","thumb anomalies anaemia","erythrocyte adenosine deaminase","steroid-responsive anaemia child","transfusion dependent infant","iron chelation children","stem cell transplant DBA","cancer predisposition colorectal","inherited bone marrow failure"],
related: ["inherited-bone-marrow-failure","anaemia-child","pancytopenia-aplastic","transfusion-adult","beta-thalassaemia","long-term-steroid-therapy","genetic-counselling","wilson-haemochromatosis","haemolytic-anaemia","childhood-solid-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with severe macrocytic anaemia, very low reticulocytes and normal white cells and platelets — sometimes with thumb or facial anomalies — suggests Diamond-Blackfan anaemia: confirm with marrow, eADA and ribosomal gene testing, transfuse to keep Hb 9–10 g/dL in the first year, then trial steroids at the lowest effective dose (≤ 0.3 mg/kg/day maintenance), chelate iron early, consider stem cell transplant, and plan lifelong cancer surveillance.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Infants.</p></div>
<div><h4>Blood</h4><p>Macrocytic, retic low.</p></div>
<div><h4>Clue</h4><p>Thumb anomaly.</p></div>
<div><h4>Test</h4><p>eADA, genes.</p></div>
<div><h4>Rx</h4><p>Transfuse, steroid.</p></div>
<div><h4>Later</h4><p>Cancer screening.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, infants with transfusion-dependent anaemia are managed at JDWNRH paediatrics; desferrioxamine is available; genetic testing and transplant require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~5–7 per million births, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ribosomal haploinsufficiency → p53 activation → erythroid progenitor apoptosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HSCT timing; steroid vs transfusion long term.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pallor, poor feeding, failure to thrive, anomalies, short stature.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Transient erythroblastopenia of childhood, parvovirus, Fanconi anaemia, Pearson syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, retics, MCV, HbF, eADA, marrow, genetic panel, parvovirus PCR.</li></ul>
` },

{ id: "staging", title: "DBA tool", html: `
<p>Enter values: the tool checks the pattern.</p>
<div class="calc" data-calc="dbacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Transfusion, steroids, chelation, HSCT.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("desferrioxamine")}; deferasirox (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy in DBA: high-risk, transfusion needs rise.</li><li>Sibling donors: test for DBA variant.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-month-old, Hb 5, retic 0.1%", "Transfuse; DBA workup"],["Steroid dose > 0.3 mg/kg needed", "Return to transfusions"],["Ferritin 2500", "Intensify chelation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iron overload, steroid toxicity, MDS/AML, solid tumours.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology lifelong; cancer surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant macrocytic anaemia, low retics", [F.s("Exclude parvovirus/TEC; eADA, genes"), F.a, F.d("DBA confirmed?"), F.b([["Yes", F.e("Transfuse < 1 y → steroid trial; chelation")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids in early infancy", "Growth harm", "Transfuse first year"],["High steroid maintenance", "Toxicity", "≤ 0.3 mg/kg"],["Late chelation", "Organ damage", "Early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Blood picture?", "Macrocytic anaemia, low retics.")}
${qa("Intern/MO", "Biochemical marker?", "Raised eADA.")}
${qa("Specialist", "Max steroid maintenance?", "0.3 mg/kg/day.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DBA international consensus 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38697731" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">DBA consensus 2008 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2654478/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">DBA consensus record (via search summary). <a href="https://research.regionh.dk/en/publications/diagnosis-treatment-and-surveillance-of-diamond-blackfan-anaemia-/" target="_blank" rel="noopener">RegionH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment thresholds", "<span class='warn'>Search summary</span>", "2024 consensus"],["Presentation, eADA", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dbacalc"]], "qc")}
` }
]
});
