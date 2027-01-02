/* High white cell count (leukocytosis) — approach — NEW (batch N-139, 22 Dec 2026). Related: leukaemia-lymphoma, mpn-polycythaemia, sepsis-adult, hypereosinophilic-syndrome, strongyloidiasis, lymphnode-adult, splenomegaly-approach, infectious-mononucleosis. Sources (search summaries): Riley LK, Rupert J. Evaluation of patients with leukocytosis. Am Fam Physician 2015;92(11):1004–11 (WBC &gt; 11 × 10⁹/L; history, exam and smear central; &gt; 100 × 10⁹/L almost always leukaemia/MPN); AFP FP Essentials 2019 leukocytosis and leukaemia; AMBOSS leukocytosis (malignancy red flags: constitutional symptoms, bleeding, nodes/organomegaly, anaemia/thrombocytopenia, WBC &gt; 30; monomorphic vs pleomorphic). Marked: thresholds (expert). Calculator: wbcwork. */
registerPage({
id: "leukocytosis-approach",
title: "High white cell count (leukocytosis) — approach",
subtitle: "WBC above 11 × 10⁹/L in non-pregnant adults. Most is reactive (infection, inflammation, steroids, smoking, stress). Look at the differential and the film: blasts, cytopenias, very high counts or nodes/spleen mean leukaemia until proven otherwise.",
age: "Adults", specs: ["medicine","onc"],
keywords: ["leukocytosis","high white count","raised WBC","neutrophilia","lymphocytosis","eosinophilia","leukaemoid reaction"],
related:["leukaemia-lymphoma","mpn-polycythaemia","sepsis-adult","hypereosinophilic-syndrome","strongyloidiasis","lymphnode-adult","splenomegaly-approach","infectious-mononucleosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Confirm the count, identify <b>which cell</b> is raised, exclude sepsis and other emergencies, then use symptoms, examination and the <b>blood film</b> to decide on haematology referral.${r(1,2)}</p>
<div class="glance">
<div><h4>&gt; 11</h4><p>Definition.</p></div>
<div><h4>Differential</h4><p>Which cell?</p></div>
<div><h4>Film</h4><p>Blasts?</p></div>
<div><h4>Other lines</h4><p>Hb, platelets.</p></div>
<div><h4>&gt; 100</h4><p>Leukaemia/MPN.</p></div>
<div><h4>Reactive</h4><p>Most cases.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Peripheral smear review is available at district hospital laboratories; flow cytometry and marrow at the national referral hospital, with many cases referred to India ${LB.loc()}. Eosinophilia in Bhutan: think worms (Strongyloides, hookworm) ${LB.loc()}.</p><p>Filariasis: WHO's 2024 report does not name Bhutan among the countries with lymphatic filariasis; India, Nepal and Bangladesh are named ${r(3)}. No survey from Bhutan was found, so ask about living or working in those countries; do not rule it out by address alone.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cell", "Reactive causes", "Primary"], [["Neutrophils", "Bacterial infection, inflammation, steroids, smoking, stress, pregnancy, asplenia", "CML, MPN"],["Lymphocytes", "Viral (EBV, CMV), pertussis, TB", "CLL, ALL, lymphoma"],["Eosinophils", "Worms, allergy, drugs, adrenal insufficiency", "HES, leukaemia"],["Monocytes", "TB, endocarditis, recovery", "CMML"],["Basophils", "Rare", "CML"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Demargination (steroids, adrenaline), increased marrow output (infection) or clonal proliferation (malignancy).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The upper limit varies by laboratory and ethnicity; pregnancy raises normal counts. WBC &gt; 30 × 10⁹/L as a red flag is a teaching threshold ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Infection symptoms, steroids, smoking, recent surgery/trauma.</li><li>Constitutional: fever, sweats, weight loss; bleeding, bone pain.</li><li>Nodes, spleen, liver, skin.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Fever, focus, left shift, toxic granulation", "Bacterial infection"],["On prednisolone, well", "Steroid demargination"],["Older adult, mature lymphocytes, smudge cells", "CLL"],["Very high neutrophils + basophils, big spleen", "CML"],["Blasts, anaemia, low platelets", "Acute leukaemia"],["Eosinophilia, abdominal symptoms", "Strongyloides/worms"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC with differential and blood film.${r(2)}</li><li>CRP, cultures if febrile; LDH, uric acid, LFT, renal function.</li><li>Stool ova and Strongyloides serology for eosinophilia.</li><li>Haematology: flow cytometry, BCR-ABL, marrow.</li></ul>
` },

{ id: "staging", title: "Work-up tool", html: `
<p>Enter count and features: the tool sorts reactive vs referral (AAFP 2015, AMBOSS; thresholds expert).</p>
<div class="calc" data-calc="wbcwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat infection or other cause; repeat count after recovery.</li><li>Urgent (same day) haematology: blasts, WBC &gt; 100, cytopenias, symptomatic hyperleucocytosis.</li><li>Hydration for tumour lysis risk once leukaemia confirmed.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No drug treats leukocytosis itself; ${dr("prednisolone")} causes neutrophilia — interpret counts accordingly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: WBC up to ~15 normal, higher in labour ${LB.exp()}.</li><li>Children: see leukaemia-lymphoma; lymphocytosis normal in young children.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man, 70, WBC 25, lymphocytes 20, well", "Film — likely CLL; non-urgent haematology"],["Woman on prednisolone, WBC 14 neutrophils, afebrile", "Steroid effect; monitor"],["Man, WBC 120, spleen to umbilicus", "CML — urgent haematology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Leukostasis (very high blasts), tumour lysis, missed sepsis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat 4–6 weeks after a reactive cause resolves ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised WBC", [F.s("Differential + film"), F.a, F.d("Blasts, cytopenias, &gt; 100, nodes/spleen?"), F.b([["Yes", F.e("Urgent haematology")], ["No", F.e("Treat reactive cause; repeat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No film", "Missed leukaemia", "Always film"],["Antibiotics for steroid neutrophilia", "Overtreatment", "Drug history"],["Steroids for eosinophilia before worms excluded", "Strongyloides hyperinfection", "Stool, serology, ivermectin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "WBC &gt; 11 × 10⁹/L in non-pregnant adults.")}
${qa("Intern/MO", "WBC &gt; 100 means?", "Almost always leukaemia or myeloproliferative disorder.")}
${qa("Specialist", "Film clue to malignancy?", "Monomorphic cells (blasts); pleomorphic suggests reactive.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Riley LK, Rupert J. Evaluation of patients with leukocytosis. Am Fam Physician 2015;92(11):1004–11 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2015/1201/p1004.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">AMBOSS. Leukocytosis (red flags; via search summary). <a href="https://www.amboss.com/us/knowledge/leukocytosis" target="_blank" rel="noopener">amboss.com</a></li>
<li id="ref-3">World Health Organization. Global programme to eliminate lymphatic filariasis: progress report, 2024. <i>Wkly Epidemiol Rec</i> 2025;100(40):439–449 (Table 1). <a href="https://www.who.int/publications/i/item/who-wer10040-439-449" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AAFP 2015", "<span class='warn'>Search summary</span>", "Definition, &gt; 100"],["Red flag WBC 30", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "wbcwork"]], "qc")}
` }
]
});
