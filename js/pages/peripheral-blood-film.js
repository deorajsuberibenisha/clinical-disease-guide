/* Peripheral blood film (smear) interpretation — NEW (batch N-168, 22 Dec 2026). Related: fbc-interpretation, anaemia-adult, haemolytic-anaemia, ttp-hus, leukaemia-lymphoma, malaria-adult, malaria-child, thal-child, sickle-cell-disease, pancytopenia-aplastic, iron-studies-interpretation, g6pd-deficiency. Sources (search summaries): Peripheral blood smear (PubMed 21250106, Clinical Methods); WikEM: schistocytes ≥ 1% suggest TMA (TTP/HUS, DIC, HELLP, valves, malignant hypertension), absence doesn't exclude; spherocytes — hereditary spherocytosis, warm AIHA, transfusion reaction, burns (DAT separates); target cells — thalassaemia, HbC, liver disease, iron deficiency, post-splenectomy; blasts — acute leukaemia, urgent; hypersegmented neutrophils — B12/folate (≥ 5 or ≥ 6 lobes by source). Indications: unexplained anaemia, flagged blasts, haemolysis/TMA/DIC, malaria, pancytopenia, leukoerythroblastic picture. Other cells (tear drops, rouleaux, Howell-Jolly, bite cells, Döhle bodies) recalled, marked. Calculator: filmcheck. */
registerPage({
id: "peripheral-blood-film",
title: "Peripheral blood film (smear) interpretation",
subtitle: "A blood film shows what automated counters miss: schistocytes in thrombotic microangiopathy, blasts in acute leukaemia, malaria parasites, spherocytes in haemolysis, and hypersegmented neutrophils in B12 or folate deficiency. Request a film with a clear clinical question. Some findings, such as blasts, schistocytes with low platelets, or malaria, need same-day action.",
age: "All ages", specs: ["medicine","paeds","onc"],
keywords: ["peripheral blood film","blood smear","peripheral smear","blood film interpretation","schistocytes","spherocytes","target cells","blasts on film","hypersegmented neutrophils","tear drop cells","rouleaux","leukoerythroblastic","malaria film"],
related: ["fbc-interpretation","anaemia-adult","haemolytic-anaemia","ttp-hus","leukaemia-lymphoma","malaria-adult","malaria-child","thal-child","sickle-cell-disease","pancytopenia-aplastic","iron-studies-interpretation","g6pd-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Schistocytes ≥ 1% suggest TMA;${r(2)} blasts need urgent haematology;${r(2)} spherocytes need a DAT;${r(2)} ask the lab a specific question.${r(2)}</p>
<div class="glance">
<div><h4>Schistocytes</h4><p>TTP/HUS/DIC.</p></div>
<div><h4>Blasts</h4><p>Acute leukaemia.</p></div>
<div><h4>Spherocytes</h4><p>AIHA / HS.</p></div>
<div><h4>Target cells</h4><p>Thal, liver.</p></div>
<div><h4>Hypersegmented</h4><p>B12/folate.</p></div>
<div><h4>Parasites</h4><p>Malaria.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Thick and thin films for malaria are done at district hospitals in endemic southern districts; RDTs are used elsewhere ${LB.loc()}. Film review by a pathologist is available at JDWNRH and regional referral hospitals — note the clinical question on the request ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Film review complements the FBC; urgent findings should be phoned to clinicians ${LB.exp()}.</p>
` },

{ id: "patho", title: "Red cell findings", html: `
${tbl(["Finding", "Causes"], [["Schistocytes (fragments)", "TTP, HUS, DIC, HELLP, mechanical valves, malignant hypertension"],["Spherocytes", "Hereditary spherocytosis, warm AIHA, burns, transfusion reaction"],["Target cells", "Thalassaemia, HbC/E, liver disease, post-splenectomy"],["Tear-drop cells", "Myelofibrosis, marrow infiltration"],["Bite/blister cells", "G6PD deficiency haemolysis"],["Sickle cells", "Sickle cell disease"],["Rouleaux", "Myeloma, high globulins, inflammation"],["Howell–Jolly bodies", "Hyposplenism/splenectomy"],["Pencil cells, microcytes", "Iron deficiency"],["Macrocytes/oval macrocytes", "B12/folate, alcohol, liver, drugs"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds (e.g. lobes for hypersegmentation, % schistocytes) vary between laboratories.${r(2)}</p>
` },

{ id: "presentation", title: "White cell findings", html: `
<p>Blasts (acute leukaemia), hypersegmented neutrophils (megaloblastic), toxic granulation/Döhle bodies (infection), smear cells (CLL), atypical lymphocytes (EBV, dengue), eosinophilia (parasites, allergy), leukoerythroblastic picture (marrow infiltration, severe sepsis).</p>
` },

{ id: "ddx", title: "Platelet findings", html: `
<p>Clumping (pseudothrombocytopenia — repeat in citrate), giant platelets (ITP, inherited), low platelets with schistocytes (TMA).</p>
` },

{ id: "invest", title: "When to request", html: `
<ul><li>Unexplained anaemia, cytopenias, very high WBC, suspected haemolysis/TMA/DIC, suspected malaria, analyser flags.${r(2)}</li></ul>
` },

{ id: "staging", title: "Film findings interpreter", html: `
<p>Tick findings: the tool lists causes and urgent actions.</p>
<div class="calc" data-calc="filmcheck"></div>
` },

{ id: "manage", title: "Management by finding", html: `
<ul><li>Schistocytes + low platelets: urgent haematology — TTP is an emergency (plasma exchange).</li><li>Blasts: same-day haematology; check for DIC, tumour lysis.</li><li>Spherocytes: DAT, haemolysis screen (LDH, bilirubin, haptoglobin, reticulocytes).</li><li>Malaria parasites: treat per national guideline; parasitaemia % guides severity.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("artesunate")} for severe malaria; ${dr("prednisolone")} for warm AIHA (specialist); ${dr("vitamin_b12")}/${dr("folic_acid")} for megaloblastic changes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: normal nucleated RBCs; fragmented cells in DIC.</li><li>Pregnancy: schistocytes in HELLP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 12, schistocytes, confusion", "TTP — urgent plasma exchange referral"],["WBC 80, blasts 60%", "Acute leukaemia — same-day haematology"],["Platelets 40 on analyser, clumps on film", "Pseudothrombocytopenia — repeat citrate sample"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed TTP or leukaemia; unnecessary platelet transfusion for pseudothrombocytopenia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat film to monitor response (malaria clearance, haemolysis, megaloblastic recovery).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal FBC", [F.s("Film with clinical question"), F.a, F.d("Blasts, schistocytes + low platelets, or parasites?"), F.b([["Yes", F.e("Same-day action: haematology / malaria treatment")], ["No", F.e("Interpret pattern; targeted tests")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Transfusing platelets in TTP", "Thrombosis", "Look for schistocytes"],["Ignoring platelet clumps", "Wrong diagnosis", "Check film"],["No clinical details on request", "Missed findings", "State question"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Schistocytes suggest?", "Thrombotic microangiopathy (TTP/HUS/DIC).")}
${qa("Intern/MO", "Test after finding spherocytes?", "Direct antiglobulin (Coombs) test.")}
${qa("Specialist", "Howell–Jolly bodies indicate?", "Hyposplenism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Peripheral blood smear. Clinical Methods (PubMed 21250106) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21250106/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">WikEM. Peripheral blood smear (via search summary). <a href="https://wikem.org/wiki/Peripheral_blood_smear" target="_blank" rel="noopener">WikEM</a></li>
<li id="ref-3">MedlinePlus. Blood smear (via search summary). <a href="https://medlineplus.gov/ency/article/003665.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Key findings, indications", "<span class='warn'>Search summary</span>", "Clinical Methods/WikEM"],["Extended findings table", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "filmcheck"]], "qc")}
` }
]
});
