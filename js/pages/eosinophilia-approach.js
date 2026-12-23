/* Eosinophilia: approach in adults — NEW (batch N-234, 22 Dec 2026). Related: hypereosinophilic-syndrome, strongyloidiasis, toxocariasis, dress-syndrome, eosinophilic-lung-disease, worms-child, filariasis-lymphoedema, asthma-adult, fbc-interpretation, leukocytosis-approach. Sources (search summaries): Butt NM, et al. Guideline for the investigation and management of eosinophilia (BSH, Br J Haematol 2017; doi 10.1111/bjh.14488; Cardiff ORCA copy): high-dose corticosteroids for severe/life-threatening eosinophilia; patients on corticosteroids at strongyloides risk should receive concomitant ivermectin; serology sensitive, stool insensitive; NHS referral guide (MTW/Mid Cheshire, based on BSH): referral for persistent unexplained eosinophils &gt; 1.5 ×10⁹/L &gt; 3 months; well patients with 0.5–1.5 may not need further tests; primary care: drug and travel history, FBC/film, renal/liver function, serology; drugs (penicillins, cephalosporins, quinolones), allergic causes; Thakker et al. UK returning travellers/migrants eosinophilia guideline 2024 (J Infect; LSTM archive): concentrated stool microscopy and strongyloides serology for all, region-specific tests, filarial tests only in certain circumstances; UKHSA helminth migrant guide. Cause lists, HE definition, urgent features, molecular tests recalled, marked. Calculator: eoscalc. */
registerPage({
id: "eosinophilia-approach",
title: "Eosinophilia: approach in adults",
subtitle: "Eosinophilia means an eosinophil count above 0.5 ×10⁹/L. It is mild at 0.5–1.5, and hypereosinophilia (HE) is over 1.5 on two occasions at least a month apart (or with tissue eosinophilia). Causes: Parasites (the commonest worldwide, especially helminths): Strongyloides, hookworm, Ascaris, Toxocara, schistosomiasis, filaria, Fasciola; Allergy and atopy: asthma, eczema, allergic rhinitis; Drugs: antibiotics (penicillins, cephalosporins, quinolones), anticonvulsants, allopurinol, NSAIDs, sulfonamides. DRESS gives fever, rash, organ involvement and eosinophilia; Others: ABPA, eosinophilic granulomatosis with polyangiitis (EGPA), eosinophilic pneumonia, adrenal insufficiency, IBD, malignancy (Hodgkin lymphoma, T-cell lymphoma, solid tumours), and primary myeloid or lymphoid neoplasms (PDGFRA/B, FGFR1, JAK2 rearrangements, chronic eosinophilic leukaemia); Idiopathic HES: eosinophilia over 1.5 with organ damage; Assessment (BSH 2017, UK traveller/migrant guideline 2024): History: drugs, travel and migration, atopy, symptoms; Tests: FBC and film, renal and liver function, CXR, IgE, concentrated stool microscopy (3 samples), Strongyloides serology for anyone from or travelled to endemic areas (most of Asia including Bhutan), schistosomiasis serology if exposed. Consider ANCA, troponin and echo (cardiac damage), tryptase and B12; Strongyloides: give ivermectin before or with corticosteroids if there is risk, to prevent fatal hyperinfection. Empirical albendazole or ivermectin is reasonable in endemic settings when tests are unavailable. Urgent: eosinophils over 1.5 with organ involvement (heart, lung, neurological, thrombosis), or a very high count (over 5–10, or blasts on the film). Arrange same-day haematology and consider high-dose corticosteroids (after ivermectin cover). Persistent unexplained HE over 1.5 for 3 months needs haematology referral (bone marrow, molecular tests, T-cell clonality). Mild, asymptomatic eosinophilia (0.5–1.5) with an obvious cause may need no further tests.",
age: "Adults", specs: ["medicine","id"],
keywords: ["eosinophilia","hypereosinophilia","eosinophil count 1.5","hypereosinophilic syndrome","Strongyloides serology","ivermectin before steroids","parasitic eosinophilia","drug-induced eosinophilia","DRESS","EGPA eosinophilia","eosinophilia returning traveller","BSH eosinophilia guideline"],
related: ["hypereosinophilic-syndrome","strongyloidiasis","toxocariasis","dress-syndrome","eosinophilic-lung-disease","worms-child","filariasis-lymphoedema","asthma-adult","fbc-interpretation","leukocytosis-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Eosinophils &gt; 0.5 (hypereosinophilia &gt; 1.5); think worms, allergy, drugs; in anyone from Asia check Strongyloides serology and stool, and give ivermectin before steroids; HE with organ damage is urgent; unexplained HE &gt; 3 months → haematology.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Mild</h4><p>0.5–1.5.</p></div>
<div><h4>HE</h4><p>&gt; 1.5.</p></div>
<div><h4>Commonest</h4><p>Helminths.</p></div>
<div><h4>Strongyloides</h4><p>Serology.</p></div>
<div><h4>Steroids</h4><p>Ivermectin first.</p></div>
<div><h4>Organ damage</h4><p>Urgent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Helminths (hookworm, Ascaris, Strongyloides) are common causes of eosinophilia in Bhutan; where serology is unavailable, empirical albendazole ± ivermectin is reasonable before extensive tests — and always before high-dose steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common incidental FBC finding ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IL-5 driven eosinophil production (reactive) or clonal myeloid/lymphoid disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Filarial testing scope; empirical treatment.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; wheeze, rash, diarrhoea, larva currens, cardiac or neurological signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parasites, allergy, drugs, vasculitis, malignancy, HES.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC/film, U&amp;E, LFT, CXR, IgE.</li><li>Stool × 3, Strongyloides/schistosoma serology; ANCA, troponin, tryptase, B12.</li></ul>
` },

{ id: "staging", title: "Eosinophilia tool", html: `
<p>Enter count and tick features: the tool suggests a work-up.</p>
<div class="calc" data-calc="eoscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; stop drug.${r(1)}</li><li>Ivermectin cover before steroids.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivermectin")}; ${dr("albendazole")}; ${dr("prednisolone")} (after strongyloides cover).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid ivermectin in first trimester where possible.</li><li>Immunosuppressed: hyperinfection risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Eos 3.2, breathless, troponin raised", "Urgent haematology, steroids with ivermectin"],["Eos 0.8, asthma, well", "No further tests"],["Eos 2.0 for 4 months, tests negative", "Haematology: marrow, FIP1L1-PDGFRA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Eosinophilic myocarditis, thrombosis, Strongyloides hyperinfection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat FBC after treatment of cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Eosinophilia", [F.s("Count, organ symptoms"), F.a, F.d("Organ damage or > 5?"), F.b([["Yes", F.e("Urgent: haematology, steroids + ivermectin")], ["No", F.e("Drugs, travel, stool, serology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids without ivermectin", "Fatal hyperinfection", "Cover first"],["Single stool sample", "Missed worms", "Three + serology"],["Ignoring drug history", "Missed DRESS", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "HE threshold?", "&gt; 1.5 ×10⁹/L.")}
${qa("Intern/MO", "Before steroids in an Asian patient?", "Ivermectin.")}
${qa("Specialist", "Clonal cause to test?", "FIP1L1-PDGFRA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Butt NM, et al. BSH eosinophilia guideline (2017) (via search summary). <a href="https://orca.cardiff.ac.uk/102637/1/BCSH%20Eosinophilia%20Guideline_FINALsubmissioncopy_7thJuly2016%20%28002%29.pdf" target="_blank" rel="noopener">ORCA</a></li>
<li id="ref-2">Eosinophilia referral guide (NHS) (via search summary). <a href="https://www.mtw.nhs.uk/wp-content/uploads/2025/01/Eosinophilia.pdf" target="_blank" rel="noopener">NHS</a></li>
<li id="ref-3">Thakker C, et al. Eosinophilia in returning travellers and migrants (2024) (via search summary). <a href="https://archive.lstmed.ac.uk/25695/1/PIIS0163445324002627.pdf" target="_blank" rel="noopener">LSTM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroids/ivermectin, referral thresholds, traveller tests", "<span class='warn'>Search summary</span>", "BSH/UK"],["Cause lists, urgent features, molecular tests", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "eoscalc"]], "qc")}
` }
]
});
