/* Raised total protein and globulin: approach — NEW (batch N-234, 22 Dec 2026). Related: mgus, myeloma-adult, waldenstrom-macroglobulinaemia, amyloidosis, raised-crp-esr-approach, hiv-adult, autoimmune-hepatitis-adult, sjogren-syndrome, igg4-related-disease, kala-azar. Sources (search summaries): O'Connell TX, et al. Understanding and interpreting serum protein electrophoresis (Am Fam Physician 2005;71:105; PubMed 15663032): polyclonal broad band — reactive/inflammatory; monoclonal narrow peak — myeloma, Waldenström, plasmacytoma, smouldering myeloma, MGUS; Cleveland Clinic polyclonal gammopathy (autoimmune, Sjögren, haematologic, malignancy, HIV); StatPearls 141542; Newcastle Hospitals immunoglobulin guideline v3 (2021): monoclonal protein on SPEP → immunofixation; free light chains not needed when suspicion low or test is for high total protein/ESR; Haematologica (mass spectrometry: pseudo-monoclonal vs polyclonal). Globulin ranges, polyclonal cause list, MGUS/myeloma criteria, low globulin causes, urgent features recalled, marked. Calculator: globcalc. */
registerPage({
id: "raised-globulin-approach",
title: "Raised total protein and globulin: approach",
subtitle: "Globulin is total protein minus albumin (normal about 20–35 g/L). A raised globulin (or total protein over 80 g/L), or a raised ESR with no clear cause, should lead to serum protein electrophoresis (SPEP). Polyclonal hypergammaglobulinaemia (a broad gamma band) has many causes: Chronic infection: HIV, hepatitis B and C, TB, visceral leishmaniasis (kala-azar), malaria, endocarditis; Chronic liver disease, especially autoimmune hepatitis and cirrhosis; Autoimmune disease: SLE, Sjögren, RA; IgG4-related disease, sarcoidosis, and Castleman disease; Monoclonal (paraprotein, a narrow M-band): do immunofixation and serum free light chains (Mayo/IMWG approach), plus FBC, calcium, creatinine, and screening for CRAB features (hypercalcaemia, renal impairment, anaemia, bone lesions). MGUS: M-protein under 30 g/L, marrow plasma cells under 10%, no CRAB. Risk-stratify and monitor; Myeloma: CRAB features or SLiM criteria; Waldenström macroglobulinaemia: IgM, hyperviscosity, lymphadenopathy; AL amyloidosis: nephrotic syndrome, cardiomyopathy, neuropathy; Pseudo-hyperproteinaemia: dehydration (albumin is raised too). Low globulin (under 20 g/L): hypogammaglobulinaemia (CLL, myeloma with immunoparesis, nephrotic syndrome, protein-losing states, drugs such as rituximab, primary immunodeficiency such as CVID). Check immunoglobulins in recurrent infections. Urgent referral: CRAB features, hyperviscosity (visual disturbance, bleeding, neurological symptoms), spinal cord compression, AKI, or calcium over 3.0.",
age: "Adults", specs: ["medicine","onc"],
keywords: ["raised globulin","high total protein","hypergammaglobulinaemia","polyclonal gammopathy","monoclonal gammopathy","paraprotein","serum protein electrophoresis","immunofixation","free light chains","CRAB criteria","low globulin hypogammaglobulinaemia","MGUS myeloma screen"],
related: ["mgus","myeloma-adult","waldenstrom-macroglobulinaemia","amyloidosis","raised-crp-esr-approach","hiv-adult","autoimmune-hepatitis-adult","sjogren-syndrome","igg4-related-disease","kala-azar"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Globulin = total protein − albumin; raised → SPEP: broad polyclonal band = chronic infection/liver/autoimmune (HIV, hepatitis, TB, kala-azar); narrow M-band = immunofixation + FLC + CRAB screen (MGUS, myeloma, Waldenström); low globulin → immunoglobulins.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Globulin</h4><p>TP − albumin.</p></div>
<div><h4>Raised</h4><p>SPEP.</p></div>
<div><h4>Polyclonal</h4><p>Reactive.</p></div>
<div><h4>Monoclonal</h4><p>IFE, FLC, CRAB.</p></div>
<div><h4>Low</h4><p>Check Igs.</p></div>
<div><h4>Urgent</h4><p>CRAB, viscosity.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chronic infections (hepatitis B, TB, HIV) are the commonest causes of polyclonal hyperglobulinaemia in Bhutan; SPEP and immunofixation may need sending to JDWNRH or abroad — screen CRAB features locally first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A clue to chronic inflammation or plasma cell disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Polyclonal B-cell activation vs clonal plasma cell expansion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>When to add free light chains.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bone pain, fatigue, infections, renal impairment (myeloma); features of infection/autoimmunity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dehydration, polyclonal causes, paraproteinaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SPEP, immunofixation, FLC, immunoglobulins.</li><li>FBC, calcium, creatinine, HIV/hepatitis serology, LFT, ANA.</li></ul>
` },

{ id: "staging", title: "Globulin tool", html: `
<p>Enter total protein and albumin and tick features: the tool interprets.</p>
<div class="calc" data-calc="globcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pattern-directed work-up.${r(1)}</li><li>Haematology for paraprotein with CRAB.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat underlying cause; myeloma therapy is specialist.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: MGUS common (3% over 50).</li><li>HIV: polyclonal and occasional paraprotein.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Globulin 55, broad band, HBsAg+", "Chronic hepatitis B assessment"],["IgG kappa 18 g/L, normal CRAB", "MGUS — risk stratify, monitor"],["Globulin 60, Ca 3.2, creatinine 250", "Urgent myeloma pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyperviscosity, renal failure, infections.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MGUS: 6 months then yearly per risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised globulin", [F.s("SPEP"), F.a, F.d("Monoclonal band?"), F.b([["Yes", F.e("IFE, FLC, CRAB → haematology")], ["No", F.e("Polyclonal: infection, liver, autoimmune")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring raised globulin", "Missed myeloma/HIV", "Calculate it"],["No CRAB screen with paraprotein", "Missed myeloma", "FBC, Ca, creatinine"],["Not testing HIV", "Missed infection", "Serology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Globulin calculation?", "Total protein − albumin.")}
${qa("Intern/MO", "Next test after M-band?", "Immunofixation.")}
${qa("Specialist", "MGUS M-protein limit?", "&lt; 30 g/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">O'Connell TX, et al. Interpreting serum protein electrophoresis (AFP 2005) (via search summary). <a href="https://aafp.org/afp/2005/0101/p105.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Cleveland Clinic. Polyclonal gammopathy (via search summary). <a href="https://my.clevelandclinic.org/health/diseases/22403-polyclonal-gammopathy" target="_blank" rel="noopener">Cleveland Clinic</a></li>
<li id="ref-3">Newcastle Hospitals. Immunoglobulin guideline (via search summary). <a href="https://www.newcastle-hospitals.nhs.uk/wp-content/uploads/2021/02/Guideline-immunoglobulins-v3.pdf" target="_blank" rel="noopener">Newcastle</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SPEP patterns, IFE, FLC", "<span class='warn'>Search summary</span>", "AFP/Newcastle"],["Ranges, MGUS criteria, low globulin, urgent", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "globcalc"]], "qc")}
` }
]
});
