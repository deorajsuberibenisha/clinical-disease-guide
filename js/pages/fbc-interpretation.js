/* Full blood count (FBC) interpretation — NEW (batch N-158, 22 Dec 2026). Related: anaemia-adult, anaemia-child, thrombocytopenia-approach, leukocytosis-approach, leukaemia-lymphoma, mpn-polycythaemia, thal-child, hypereosinophilic-syndrome, febrile-neutropenia, coagulation-tests. Sources (search summaries): BMJ Best Practice anaemia diagnosis approach: MCV and RDW first; normocytic 80–100 fL — reticulocytes separate hypo- vs hyperproliferative; macrocytic &gt; 100 fL — film for megaloblasts/hypersegmented neutrophils. LITFL FBC: microcytic (iron deficiency, thalassaemia, sideroblastic), macrocytic (B12/folate, alcohol, liver, hypothyroid, reticulocytosis, MDS). Patient.info (ferritin for low MCV); BSH 2022 teaching (pancytopenia — infiltration, reduced production; trends). RCPE review. White cell cut-offs and urgent flags recalled, marked. Calculator: fbccalc. */
registerPage({
id: "fbc-interpretation",
title: "Full blood count (FBC) interpretation",
subtitle: "Read the haemoglobin with the MCV and reticulocytes, the white count with its differential, and the platelets together, then look at the blood film. Most abnormalities are reactive (infection, bleeding, iron deficiency), but more than one low cell line, blasts or very high counts need urgent review.",
age: "Adults and children", specs: ["medicine","paeds","onc"],
keywords: ["FBC","full blood count","CBC","complete blood count","haemoglobin","MCV","white cell count","neutrophils","lymphocytes","eosinophils","platelets","pancytopenia","blood film"],
related: ["anaemia-adult","anaemia-child","thrombocytopenia-approach","leukocytosis-approach","leukaemia-lymphoma","mpn-polycythaemia","thal-child","hypereosinophilic-syndrome","febrile-neutropenia","coagulation-tests"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify anaemia by MCV (and RDW);${r(1)} microcytic → ferritin; macrocytic → B12/folate, alcohol, liver, thyroid, film;${r(2,3)} two or more low lines → think marrow.${r(4)}</p>
<div class="glance">
<div><h4>Hb + MCV</h4><p>Type of anaemia.</p></div>
<div><h4>Retics</h4><p>Production?</p></div>
<div><h4>WBC diff</h4><p>Which cell?</p></div>
<div><h4>Platelets</h4><p>Low/high.</p></div>
<div><h4>Film</h4><p>Blasts, fragments.</p></div>
<div><h4>Trend</h4><p>Old results.</p></div>
</div>
${box("bt", "Bhutan note", `<p>FBC is available in all hospitals; blood films are read at district labs, with haematology review at JDWNRH ${LB.loc()}. Iron deficiency, thalassaemia trait (eastern Bhutan) and hookworm-related anaemia are common causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Reference ranges (adult)", html: `
${tbl(["Parameter", "Typical range"], [["Haemoglobin", "Men 130–170 g/L; women 120–150 g/L"],["MCV", "80–100 fL"],["White cells", "4–11 × 10⁹/L"],["Neutrophils", "2–7.5"],["Lymphocytes", "1–4"],["Eosinophils", "&lt; 0.5"],["Platelets", "150–400"]])}
<p>Ranges ${LB.exp("LAB-DEPENDENT")}; children differ by age.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Low counts arise from reduced production (marrow failure, deficiency, infiltration), increased loss/destruction (bleeding, haemolysis, immune), or pooling (spleen); high counts are reactive or clonal.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ethnic neutrophil ranges differ (benign ethnic neutropenia) ${LB.exp()}; anaemia thresholds in pregnancy and children differ (WHO).</p>
` },

{ id: "presentation", title: "Red cells", html: `
${tbl(["MCV", "Causes", "Next test"], [["Low (&lt; 80)", "Iron deficiency, thalassaemia, anaemia of inflammation, sideroblastic", "Ferritin; Hb electrophoresis if ferritin normal"],["Normal", "Bleeding, chronic disease, CKD, haemolysis, marrow", "Reticulocytes, U&amp;E, LDH/bilirubin"],["High (&gt; 100)", "B12/folate, alcohol, liver, hypothyroid, drugs, reticulocytosis, MDS", "B12, folate, LFT, TSH, film"]])}
` },

{ id: "ddx", title: "White cells", html: `
${tbl(["Finding", "Common causes"], [["Neutrophilia", "Bacterial infection, steroids, inflammation, stress, smoking, CML"],["Neutropenia", "Viral, drugs, B12/folate, autoimmune, marrow, ethnic"],["Lymphocytosis", "Viral (EBV, pertussis), CLL"],["Lymphopenia", "HIV, steroids, sepsis, lymphoma"],["Eosinophilia", "Parasites, allergy, drugs, Addison, lymphoma, HES"],["Monocytosis", "TB, chronic infection, CMML"]])}
<p>Lists ${LB.exp("COMPILED")}.</p>
` },

{ id: "invest", title: "Platelets", html: `
<ul><li>Low: see thrombocytopenia-approach (exclude clumping artefact).</li><li>High: reactive (iron deficiency, infection, bleeding, post-splenectomy) or myeloproliferative.</li></ul>
` },

{ id: "staging", title: "FBC tool", html: `
<p>Enter values: the tool flags abnormalities and suggests next tests (ranges adult, lab-dependent).</p>
<div class="calc" data-calc="fbccalc"></div>
` },

{ id: "manage", title: "Urgent flags", html: `
<ul><li>Hb &lt; 70 g/L or symptomatic; neutrophils &lt; 0.5 (especially with fever); platelets &lt; 20 or bleeding; WBC &gt; 50 or blasts; pancytopenia; red cell fragments (TTP/HUS/DIC) ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Treat cause: ${dr("ferrous")} for iron deficiency; ${dr("vitamin_b12")} for B12 deficiency; folic acid. Review drugs causing cytopenias (carbimazole, cotrimoxazole, methotrexate, clozapine).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: higher lymphocytes in infancy; Hb nadir at 8–12 weeks.</li><li>Pregnancy: Hb &lt; 110 g/L (1st/3rd trimester) is anaemia; mild neutrophilia normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hb 95, MCV 65, ferritin normal", "Thalassaemia trait — electrophoresis"],["Pancytopenia + fever", "Urgent haematology, film, marrow"],["Eosinophils 3.0, abdominal pain", "Stool for parasites (Strongyloides)"]])}
` },

{ id: "complications", title: "Pitfalls", html: `
<p>Treating a number without the film; missing iron deficiency in a 'normal' MCV mixed picture; pseudothrombocytopenia from clumping.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat FBC 2–4 weeks after starting iron (Hb should rise ~10–20 g/L) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal FBC", [F.s("Which lines? Compare old results"), F.a, F.d("More than one line low or blasts?"), F.b([["Yes", F.e("Urgent film, haematology")], ["No", F.e("Single line: classify (MCV/differential) → targeted tests")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Iron for every microcytosis", "Iron overload in thalassaemia", "Check ferritin"],["Ignoring neutropenia with fever", "Sepsis death", "Treat as febrile neutropenia"],["No film in pancytopenia", "Missed leukaemia", "Always film"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First test for microcytic anaemia?", "Ferritin.")}
${qa("Intern/MO", "Causes of macrocytosis?", "B12/folate, alcohol, liver disease, hypothyroidism, drugs, reticulocytosis, MDS.")}
${qa("Specialist", "Pancytopenia mechanisms?", "Marrow failure/infiltration, deficiency, hypersplenism, immune.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BMJ Best Practice. Evaluation of anaemia: diagnosis approach (via search summary). <a href="https://bestpractice.bmj.com/topics/en-gb/93/diagnosis-approach" target="_blank" rel="noopener">BMJ BP</a></li>
<li id="ref-2">LITFL. Full blood count (via search summary). <a href="https://litfl.com/full-blood-count/" target="_blank" rel="noopener">LITFL</a></li>
<li id="ref-3">Patient.info. FBC and peripheral blood film (via search summary). <a href="https://patient.info/doctor/haematology/peripheral-blood-film" target="_blank" rel="noopener">Patient</a></li>
<li id="ref-4">British Society for Haematology. FBC teaching slides 2022 (via search summary). <a href="https://b-s-h.org.uk/media/20968/al-bsh-fbc-2022-without-images.pdf" target="_blank" rel="noopener">BSH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Anaemia by MCV", "<span class='warn'>Search summary</span>", "BMJ/LITFL"],["WBC lists, ranges, urgent flags", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fbccalc"]], "qc")}
` }
]
});
