/* Cold agglutinin disease (CAD) — NEW (batch N-325, 22 Dec 2026). Related: haemolytic-anaemia, waldenstrom-macroglobulinaemia, raynaud-phenomenon, chilblains, transfusion-adult, macrocytosis-approach, infectious-mononucleosis, non-hodgkin-lymphoma, cryoglobulinaemic-vasculitis, anaemia-adult. Sources (search summaries): Berentsen S et al. CAD reviews (PMC6497508, PMC7154122, PMC8432332 — diagnostic criteria chronic haemolysis, polyspecific DAT insufficient, C3d positive, titre ≥ 64 at 4 °C; prewarmed samples; CAS secondary; cold avoidance mainstay; no corticosteroids; rituximab ± bendamustine first line; rituximab-fludarabine 76%; sutimlimab trials; complement inhibitors/warmed transfusion rescue); J Blood Med JBM.S177621; BJHM 2024 (UCL). Clonal nature, secondary causes, acrocyanosis, MCV artefact, folic acid, perioperative warming recalled, marked. Calculator: cadcalc. */
registerPage({
id: "cold-agglutinin-disease",
title: "Cold agglutinin disease (CAD)",
subtitle: "An autoimmune haemolytic anaemia from IgM antibodies that bind red cells in the cold and fix complement (via search summary). Recalled: primary CAD is a clonal B-cell disorder of older adults; secondary cold agglutinin syndrome follows Mycoplasma, EBV, COVID-19 or lymphoma (treat the cause). Diagnosis (via search summary): Chronic haemolysis; DAT positive for C3d (IgG negative or weak); Cold agglutinin titre ≥ 64 at 4 °C; Samples kept at 37 °C; Recalled: acrocyanosis and Raynaud-like symptoms; falsely high MCV and low RBC count from agglutination in the analyser. Management (via search summary): Cold avoidance is the mainstay; treat only symptomatic disease; No corticosteroids; Rituximab ± bendamustine first line; Complement inhibition (sutimlimab, C1s) and warmed transfusion as rescue; Recalled: folic acid; blood warmer for transfusion and infusions; keep warm in theatre (cardiac surgery with hypothermia is risky).",
age: "Older adults (median ~70); secondary at any age", specs: ["onc","medicine"],
keywords: ["cold agglutinin disease","IgM cold antibody haemolysis","C3d direct antiglobulin test","cold agglutinin titre","acrocyanosis cold","falsely raised MCV agglutination","Mycoplasma cold agglutinins","rituximab bendamustine","sutimlimab complement","blood warmer transfusion","avoid steroids CAD","secondary cold agglutinin syndrome"],
related: ["haemolytic-anaemia","waldenstrom-macroglobulinaemia","raynaud-phenomenon","chilblains","transfusion-adult","macrocytosis-approach","infectious-mononucleosis","non-hodgkin-lymphoma","cryoglobulinaemic-vasculitis","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older adult with chronic haemolytic anaemia, cold-induced blue fingers and a strangely high MCV that corrects when the sample is warmed may have cold agglutinin disease — confirm with a C3d-positive DAT and cold agglutinin titre (sample kept at 37 °C), look for a lymphoproliferative disorder, avoid cold, warm all transfusions and fluids, do not use steroids, and use rituximab ± bendamustine or complement inhibition for symptomatic disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Antibody</h4><p>IgM cold.</p></div>
<div><h4>DAT</h4><p>C3d+.</p></div>
<div><h4>Titre</h4><p>≥ 64.</p></div>
<div><h4>Clue</h4><p>Acrocyanosis.</p></div>
<div><h4>Avoid</h4><p>Cold, steroids.</p></div>
<div><h4>Treat</h4><p>Rituximab ± B.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cold winters worsen symptoms — advise warm clothing and heated rooms; keep blood samples warm in transport; rituximab requires specialist referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~15–20% of autoimmune haemolytic anaemias (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgM binds RBCs in cool peripheries → complement C3b deposition → extravascular (liver) and intravascular haemolysis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sutimlimab availability and role.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, anaemia, acrocyanosis, dark urine in cold, jaundice.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Warm AIHA, cryoglobulinaemia, PNH, Raynaud phenomenon, paroxysmal cold haemoglobinuria.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (warm sample), film, retics, LDH, bilirubin, haptoglobin, DAT (C3d), titre, thermal amplitude, SPEP/immunofixation, marrow.</li></ul>
` },

{ id: "staging", title: "CAD tool", html: `
<p>Enter values: the tool checks the pattern.</p>
<div class="calc" data-calc="cadcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cold avoidance; targeted therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("folic_acid")}; rituximab ± bendamustine; sutimlimab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cardiac surgery: avoid hypothermia; plan with haematology.</li><li>Mycoplasma-associated: self-limiting; supportive.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Severe haemolysis needing blood", "Warmed transfusion; consider complement inhibitor"],["Steroids started", "Stop — ineffective"],["Paraprotein + marrow lymphoma", "Haematology-directed therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe anaemia, thrombosis, digital ischaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology 3–6 monthly; Hb, LDH.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haemolysis + cold symptoms", [F.s("DAT, titre (warm sample)"), F.a, F.d("C3d+, titre ≥ 64?"), F.b([["Yes", F.e("CAD: cold avoidance; treat if symptomatic")], ["No", F.e("Warm AIHA/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Cold sample transport", "False results", "37 °C"],["Treating with steroids", "Ineffective", "Rituximab"],["Cold IV fluids/blood", "Haemolysis", "Warmer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Antibody class?", "IgM.")}
${qa("Intern/MO", "DAT pattern?", "C3d positive.")}
${qa("Specialist", "First-line therapy?", "Rituximab ± bendamustine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CAD diagnosis and management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7154122/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CAD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6497508/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CAD in clinical practice (via search summary). <a href="https://www.imrpress.com/journal/BJHM/87/11/10.31083/BJHM57786" target="_blank" rel="noopener">BJHM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Secondary causes, artefacts", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cadcalc"]], "qc")}
` }
]
});
