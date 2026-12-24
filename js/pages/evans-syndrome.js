/* Evans syndrome — NEW (batch N-310, 22 Dec 2026). Related: itp, haemolytic-anaemia, thrombocytopenia-approach, primary-immunodeficiency, chronic-lymphocytic-leukaemia, sle-adult, non-hodgkin-lymphoma, anaemia-child, neutropenia-approach, large-granular-lymphocyte-leukaemia. Sources (search summaries): Evans syndrome: clinical perspectives (J Blood Med 2018, PubMed 30349415 — secondary 27–50%; adults malignancy/SLE, children PID/ALPS; steroids first-line, IVIG; refractory options incl sirolimus); Diagnosis and management of Evans syndrome in adults: first consensus recommendations (Lancet Haematol 2024, PubMed 38968944 — rituximab second-line warm AIHA); paediatric natural history (PubMed 28654461 — rituximab most used second-line; 32% remission off treatment at 4.8 years); StatPearls NBK519015. Lab diagnosis details recalled, marked. Calculator: evanscalc. */
registerPage({
id: "evans-syndrome",
title: "Evans syndrome",
subtitle: "Evans syndrome is the concomitant or sequential occurrence of immune thrombocytopenia and warm autoimmune haemolytic anaemia, sometimes with autoimmune neutropenia (via search summary). Secondary causes (via search summary): found in 27–50%. In adults, mainly lymphoproliferative disease (CLL, lymphoma) and SLE; in children, primary immunodeficiency (CVID) and ALPS. Diagnosis (recalled): DAT-positive haemolysis (anaemia, reticulocytes, high LDH and bilirubin, low haptoglobin, spherocytes) plus thrombocytopenia after excluding other causes. Treatment (via search summary; adult consensus 2024): Steroids first-line; IVIG for severe thrombocytopenia; Rituximab is the main second-line agent; Refractory: TPO receptor agonists, sirolimus (especially ALPS), MMF, ciclosporin, splenectomy, HSCT; Course (via search summary): high relapse rate and infectious/thrombotic complications; only about a third are in remission off treatment at about 5 years.",
age: "Children and adults", specs: ["onc","paeds","medicine"],
keywords: ["Evans syndrome","autoimmune haemolytic anaemia plus ITP","DAT positive thrombocytopenia","autoimmune cytopenias multiple","ALPS autoimmune lymphoproliferative","primary immunodeficiency cytopenia child","CLL lymphoma secondary Evans","SLE haemolysis thrombocytopenia","steroids IVIG rituximab","sirolimus refractory cytopenia","relapsing autoimmune cytopenia","thrombosis haemolysis"],
related: ["itp","haemolytic-anaemia","thrombocytopenia-approach","primary-immunodeficiency","chronic-lymphocytic-leukaemia","sle-adult","non-hodgkin-lymphoma","anaemia-child","neutropenia-approach","large-granular-lymphocyte-leukaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient with DAT-positive haemolytic anaemia and immune thrombocytopenia (together or one after the other) has Evans syndrome — look hard for a secondary cause (lymphoma/CLL, SLE in adults; immunodeficiency/ALPS in children), treat with steroids (IVIG for severe bleeding), use rituximab as second line, and expect relapses, infections and thrombosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Definition</h4><p>wAIHA + ITP.</p></div>
<div><h4>Test</h4><p>DAT positive.</p></div>
<div><h4>Secondary</h4><p>27–50%.</p></div>
<div><h4>First</h4><p>Steroids ± IVIG.</p></div>
<div><h4>Second</h4><p>Rituximab.</p></div>
<div><h4>Course</h4><p>Relapsing.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, DAT and haemolysis screen are available at JDWNRH; rituximab and sirolimus require specialist access — steroids and IVIG are the immediate options ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 2 million (recalled); more severe than isolated cytopenias ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune dysregulation with autoantibodies against red cells and platelets; T-cell defects.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Splenectomy role; early rituximab.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pallor, jaundice, petechiae, bleeding, splenomegaly, lymphadenopathy (secondary).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TTP, HUS, DIC, PNH, SLE, lymphoma, HLH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, reticulocytes, DAT, LDH, haptoglobin, immunoglobulins, ANA, CT, flow cytometry (double-negative T cells for ALPS).</li></ul>
` },

{ id: "staging", title: "Evans tool", html: `
<p>Enter results: the tool interprets.</p>
<div class="calc" data-calc="evanscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immunosuppression stepwise; treat cause.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("ivig")}; ${dr("ciclosporin")}; rituximab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: test immunodeficiency/ALPS.</li><li>Older adults: CLL/lymphoma.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 5 + bleeding", "IVIG + steroids"],["Hb falling despite steroids", "Rituximab; transfuse if needed"],["Child with lymphadenopathy", "ALPS work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, severe anaemia, infection, thrombosis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC regularly; lifelong relapse risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haemolysis + thrombocytopenia", [F.s("DAT, film, exclude TMA"), F.a, F.d("DAT+, no TMA?"), F.b([["Yes", F.e("Evans — secondary screen; steroids")], ["No", F.e("TTP/HUS/DIC pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing TTP", "Fatal", "Check film for schistocytes"],["No secondary screen", "Missed lymphoma/SLE", "Screen"],["Splenectomy early in ALPS", "Sepsis", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "AIHA + ITP.")}
${qa("Intern/MO", "Second-line?", "Rituximab.")}
${qa("Specialist", "Children's secondary cause?", "PID/ALPS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Evans syndrome review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30349415/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Adult Evans consensus 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38968944/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Paediatric Evans natural history (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28654461/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, causes, treatment", "<span class='warn'>Search summary</span>", "Consensus/reviews"],["Lab work-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "evanscalc"]], "qc")}
` }
]
});
