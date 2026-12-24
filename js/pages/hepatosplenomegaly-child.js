/* Hepatosplenomegaly in children: approach — NEW (batch N-356, 22 Dec 2026). Related: hepatomegaly-approach, splenomegaly-approach, malaria-child, kala-azar, beta-thalassaemia, sickle-cell-disease, acute-lymphoblastic-leukaemia, lysosomal-storage-disorders, glycogen-storage-disease, haemophagocytic-lymphohistiocytosis. Sources (search summaries): Wolf AD & Lavine JE. Hepatomegaly in neonates and children (Pediatr Rev 2000; ucalgary PDF); Suttorp M & Classen CF. Splenomegaly in children and adolescents (Front Pediatr 2021; fped.2021.704635 — systemic disease usually; benign vs malignant; normal palpable spleen 1–2 cm in infants); Kathmandu series (J Karnali Acad Health Sci 2024 — infection commonest; leukaemia among causes); São Paulo ambulatory series (Rev Inst Med Trop 1998 — deficiency anaemia + infection); PMC7149869, PMC8298754 (EMH, HLH, Budd-Chiari, VOD, CHF). First-line tests, urgency triggers, HLH clue recalled, marked. Calculator: hsmcalc. */
registerPage({
id: "hepatosplenomegaly-child",
title: "Hepatosplenomegaly in children: approach",
subtitle: "Enlarged liver and spleen. A spleen tip 1–2 cm below the costal margin can be normal in infants (via search summary). Causes: Infection (commonest in LMICs): malaria, kala-azar, enteric fever, EBV/CMV, sepsis, TB, HIV; Haemolytic anaemia: thalassaemia, sickle cell (early), spherocytosis, AIHA; Malignancy: leukaemia, lymphoma; Storage disorders (with developmental delay): Gaucher, Niemann-Pick, glycogen storage, MPS; Others: portal hypertension, Budd-Chiari, heart failure, HLH; Recalled: First-line tests: FBC and film, reticulocytes, LFT, LDH, malaria test, ultrasound; Cytopenias or blasts: urgent haematology; Fever with cytopenias and high ferritin: HLH;",
age: "Infants and children", specs: ["paeds","onc","id"],
keywords: ["hepatosplenomegaly child","enlarged liver spleen","malaria splenomegaly","kala-azar","thalassaemia","leukaemia child","storage disorder Gaucher","glycogen storage","haemophagocytic lymphohistiocytosis","portal hypertension child","EBV hepatosplenomegaly","blood film"],
related: ["hepatomegaly-approach","splenomegaly-approach","malaria-child","kala-azar","beta-thalassaemia","sickle-cell-disease","acute-lymphoblastic-leukaemia","lysosomal-storage-disorders","glycogen-storage-disease","haemophagocytic-lymphohistiocytosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In a child with an enlarged liver and spleen, think in groups — infection (malaria, kala-azar, typhoid, EBV, TB, HIV), haemolysis (thalassaemia, spherocytosis), cancer (leukaemia, lymphoma), storage disorders (especially with developmental delay or bone pain) and congestion (portal hypertension, heart failure): start with FBC and blood film, reticulocytes, LFT, LDH, malaria test and abdominal ultrasound, and refer urgently if there are cytopenias, blasts, bleeding, or fever with very high ferritin (HLH).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Infection.</p></div>
<div><h4>Pallor</h4><p>Haemolysis.</p></div>
<div><h4>Urgent</h4><p>Cytopenias, blasts.</p></div>
<div><h4>Delay</h4><p>Storage.</p></div>
<div><h4>Test</h4><p>FBC, film, US.</p></div>
<div><h4>Fever+ferritin</h4><p>HLH.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, kala-azar occurs in southern districts and thalassaemia/HbE are common — ask about travel and family history and send a malaria/rK39 test and Hb electrophoresis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Infection commonest in LMIC series (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reticuloendothelial hyperplasia, infiltration, extramedullary haematopoiesis, congestion, storage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Order of investigation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, pallor, jaundice, bleeding, nodes, developmental delay, dysmorphism.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Riedel lobe, hyperinflated chest (pseudohepatomegaly).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, retics, LFT, LDH, ferritin, malaria/rK39, blood culture, EBV, HIV; ultrasound; marrow; enzyme assays.</li></ul>
` },

{ id: "staging", title: "Hepatosplenomegaly tool", html: `
<p>Enter findings: the tool suggests the likely group.</p>
<div class="calc" data-calc="hsmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-specific.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("artemether_lumefantrine")} for uncomplicated falciparum malaria; ${dr("ceftriaxone")} for enteric fever (per sensitivities).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: congenital infection, haemolytic disease, metabolic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pancytopenia + blasts", "Urgent haematology"],["Fever, cytopenias, ferritin > 500", "HLH criteria"],["Massive spleen, Hb low, travel", "Kala-azar / malaria"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Splenic rupture, hypersplenism, bleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Depends on cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with hepatosplenomegaly", [F.s("FBC, film, malaria, US"), F.a, F.d("Cytopenias/blasts?"), F.b([["Yes", F.e("Urgent haematology")], ["No", F.e("Infection/haemolysis/storage work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No blood film", "Missed leukaemia", "Always film"],["Missing kala-azar", "Delay", "Travel history, rK39"],["Contact sport with big spleen", "Rupture", "Advise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause (LMIC)?", "Infection.")}
${qa("Intern/MO", "First test?", "FBC and film.")}
${qa("Specialist", "HSM + delay?", "Storage disorder.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Splenomegaly in children review (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fped.2021.704635/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-2">Hepatomegaly in children (via search summary). <a href="https://papers.ucalgary.ca/paediatrics//assets/hepatomegaly-pir-2000.pdf" target="_blank" rel="noopener">Pediatr Rev</a></li>
<li id="ref-3">Hepatosplenomegaly series (via search summary). <a href="https://doaj.org/article/4ed82895416a4b10992055182d5bbe98" target="_blank" rel="noopener">JKAHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes", "<span class='warn'>Search summary</span>", "Reviews"],["Tests, urgency", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hsmcalc"]], "qc")}
` }
]
});
