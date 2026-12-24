/* Post-transfusion purpura — NEW (batch N-331, 22 Dec 2026). Related: transfusion-reactions, transfusion-adult, thrombocytopenia-approach, heparin-induced-thrombocytopenia, itp, dic-adult, ttp-hus, neonatal-thrombocytopenia, inherited-platelet-disorders, major-haemorrhage. Sources (search summaries): Post-transfusion purpura (PubMed 15720966 — HPA-1a, multiparous women); Hawkins, Aster, Curtis J Blood Med 2019 (PMC6910090 — 5–10 days after platelet-containing products; often < 10 000/µL; IVIG standard despite uncertain mechanism); Oxford Practical Transfusion Medicine (IVIG 2 g/kg over 2–5 days, ~85% response); Australian Blood criteria (IVIG treatment of choice). Platelet transfusion ineffectiveness, alternatives, haemovigilance, future products, differentials recalled, marked. Calculator: ptpcalc. */
registerPage({
id: "post-transfusion-purpura",
title: "Post-transfusion purpura",
subtitle: "A rare, severe thrombocytopenia 5–10 days after transfusion of platelet-containing products, caused by platelet alloantibodies, mostly anti-HPA-1a (via search summary). It typically affects multiparous women and can bring the platelet count below 10 ×10⁹/L. Treatment (via search summary): high-dose IVIG (2 g/kg over 2–5 days) is the treatment of choice, with ~85% response. Recalled: Random platelet transfusions are usually ineffective; HPA-compatible platelets for severe bleeding; Plasma exchange or steroids as alternatives; Report to haemovigilance; Future transfusions with HPA-compatible or washed products; Differentials: HIT, DIC, drug-induced ITP, TTP;",
age: "Adults; multiparous women", specs: ["onc","medicine"],
keywords: ["post-transfusion purpura","HPA-1a alloantibody","thrombocytopenia after transfusion","5-10 days after transfusion","multiparous women platelets","IVIG thrombocytopenia","HPA compatible platelets","haemovigilance reporting","platelet alloimmunisation","delayed transfusion reaction","severe thrombocytopenia bleeding","heparin induced thrombocytopenia differential"],
related: ["transfusion-reactions","transfusion-adult","thrombocytopenia-approach","heparin-induced-thrombocytopenia","itp","dic-adult","ttp-hus","neonatal-thrombocytopenia","inherited-platelet-disorders","major-haemorrhage"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden severe thrombocytopenia with purpura or bleeding about a week after a blood transfusion — especially in a woman who has had several pregnancies — suggests post-transfusion purpura: exclude HIT, DIC, TTP and drugs, send platelet antibody (HPA) testing, give high-dose IVIG, avoid random platelet transfusions unless life-threatening bleeding, and report to haemovigilance.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Timing</h4><p>5–10 days.</p></div>
<div><h4>Who</h4><p>Multiparous women.</p></div>
<div><h4>Antibody</h4><p>Anti-HPA-1a.</p></div>
<div><h4>Platelets</h4><p>&lt; 10.</p></div>
<div><h4>Treat</h4><p>IVIG.</p></div>
<div><h4>Report</h4><p>Haemovigilance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, HPA antibody testing is not available locally — send samples via the blood bank at JDWNRH; IVIG may need emergency procurement ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 in 50 000–100 000 transfusions; less with leucodepletion) (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Anamnestic alloantibody destroys transfused and, by unclear mechanism, own platelets.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mechanism of autologous platelet destruction.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Purpura, mucosal bleeding, haematuria, rarely intracranial bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HIT, DIC, TTP, drug-induced ITP, sepsis, dilution.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, coagulation, HIT antibodies, HPA antibody/genotyping.</li></ul>
` },

{ id: "staging", title: "PTP tool", html: `
<p>Enter details: the tool assesses likelihood.</p>
<div class="calc" data-calc="ptpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IVIG; supportive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>IVIG; ${dr("methylprednisolone")} as adjunct; ${dr("tranexamic_acid")} for mucosal bleeding.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Future transfusion: HPA-1a-negative products.</li><li>Pregnancy: risk of fetal/neonatal alloimmune thrombocytopenia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 4, mucosal bleeding", "IVIG; HPA-compatible platelets if severe"],["On heparin post-op", "Test for HIT; stop heparin if suspected"],["No IVIG", "Plasma exchange/steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, intracranial bleed, death (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Platelets until normal; antibody card.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe thrombocytopenia ~1 week after transfusion", [F.s("Exclude HIT, DIC, TTP"), F.a, F.d("PTP likely?"), F.b([["Yes", F.e("IVIG; HPA tests; report")], ["No", F.e("Treat other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Random platelet transfusion", "Ineffective, reactions", "IVIG"],["Missing HIT", "Thrombosis", "Test"],["Not reporting", "Repeat event", "Haemovigilance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Antibody?", "Anti-HPA-1a.")}
${qa("Intern/MO", "Timing?", "5–10 days post-transfusion.")}
${qa("Specialist", "Treatment?", "High-dose IVIG.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Post-transfusion purpura review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6910090/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Post-transfusion purpura (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15720966/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Australian criteria for IVIG in PTP (via search summary). <a href="https://www.criteria.blood.gov.au/MedicalCondition/View/2424?format=pdf" target="_blank" rel="noopener">Blood.gov.au</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibody, timing, IVIG", "<span class='warn'>Search summary</span>", "Reviews"],["Alternatives, products", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ptpcalc"]], "qc")}
` }
]
});
