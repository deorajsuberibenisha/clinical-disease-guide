/* Castleman disease — NEW (batch N-169, 22 Dec 2026). Related: lymphnode-adult, leukaemia-lymphoma, hiv-adult, fever-approach, night-sweats-approach, haemophagocytic-lymphohistiocytosis, sle-adult, myeloma-adult. Sources (search summaries): Fajgenbaum et al. CDCN iMCD diagnostic criteria 2017 (Blood); van Rhee et al. iMCD treatment guideline 2018 (Blood; 344 cases): siltuximab (or tocilizumab) ± steroids first line; siltuximab FDA 2014 (34% durable response); rituximab for HHV-8 MCD; unicentric CD guideline 2020 (PubMed 33284946); Nature Reviews Disease Primers 2021; Expert perspective 2026 (PubMed 40457814): iMCD-TAFRO vs iMCD-NOS; HHV-8 ~50% of MCD. Exclude HHV-8, POEMS, infections, malignancy, autoimmune mimics. Surgical cure in UCD, TAFRO features, KSHV/Kaposi association recalled, marked. Calculator: cdcheck. */
registerPage({
id: "castleman-disease",
title: "Castleman disease",
subtitle: "Castleman disease is a rare lymph-node disorder with typical histology. The unicentric form involves one node region, often causes no symptoms, and is cured by surgery. The multicentric form causes fever, sweats, widespread nodes, organ enlargement, oedema and cytopenias. It is linked to HHV-8 (often with HIV) or is idiopathic (iMCD, including TAFRO). Anti-IL-6 therapy treats iMCD and rituximab treats HHV-8 disease.",
age: "Adults mainly", specs: ["medicine","onc"],
keywords: ["Castleman disease","unicentric Castleman","multicentric Castleman","iMCD","idiopathic multicentric Castleman","TAFRO","HHV-8 Castleman","siltuximab","giant lymph node hyperplasia"],
related: ["lymphnode-adult","leukaemia-lymphoma","hiv-adult","fever-approach","night-sweats-approach","haemophagocytic-lymphohistiocytosis","sle-adult","myeloma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unicentric = localised, surgical cure;${r(3)} multicentric = systemic; HHV-8 accounts for ~50%;${r(1)} siltuximab (or tocilizumab) ± steroids first line for iMCD;${r(2)} rituximab for HHV-8 MCD.${r(2)}</p>
<div class="glance">
<div><h4>UCD</h4><p>One node region.</p></div>
<div><h4>MCD</h4><p>Systemic illness.</p></div>
<div><h4>HHV-8</h4><p>Often HIV.</p></div>
<div><h4>iMCD-TAFRO</h4><p>Severe.</p></div>
<div><h4>Diagnosis</h4><p>Excision biopsy.</p></div>
<div><h4>Treat</h4><p>Surgery / anti-IL-6 / rituximab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Excision biopsy and histopathology are done at JDWNRH; HHV-8 staining and anti-IL-6 drugs need referral abroad ${LB.loc()}. Test for HIV in all multicentric cases ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Castleman disease is a group of disorders sharing lymph node histology (hyaline-vascular to plasmacytic) with IL-6-driven inflammation in MCD.${r(1)}</p>
` },

{ id: "patho", title: "Classification", html: `
${tbl(["Type", "Features"], [["Unicentric (UCD)", "Single region, often asymptomatic mass"],["HHV-8 MCD", "HIV-positive or immunosuppressed; Kaposi sarcoma may coexist"],["POEMS-associated MCD", "Neuropathy, monoclonal plasma cells"],["iMCD-TAFRO", "Thrombocytopenia, anasarca, fever, reticulin fibrosis, organomegaly; small nodes"],["iMCD-NOS", "Plasmacytic, thrombocytosis, hypergammaglobulinaemia"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>iMCD subtypes and TAFRO criteria continue to evolve.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>MCD: fever, night sweats, weight loss, lymphadenopathy, hepatosplenomegaly, oedema/effusions, anaemia, high CRP, renal dysfunction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoma, HIV, TB, SLE, IgG4 disease, HLH, Kaposi sarcoma, myeloma/POEMS.${r(1)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Excision (not FNA) node biopsy with HHV-8 LANA-1 staining.</li><li>HIV, CRP, FBC, albumin, renal function, immunoglobulins, protein electrophoresis, PET-CT/CT.</li><li>Exclude infection, malignancy, autoimmune disease.${r(1)}</li></ul>
` },

{ id: "staging", title: "Castleman classifier", html: `
<p>Tick features: the tool suggests the subtype and treatment direction.</p>
<div class="calc" data-calc="cdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>UCD: complete surgical excision (curative); radiotherapy/embolisation if unresectable.${r(3)}</li><li>iMCD: siltuximab or tocilizumab ± corticosteroids; severe/refractory — chemotherapy, sirolimus.${r(2)}</li><li>HHV-8 MCD: rituximab ± liposomal doxorubicin; antiretroviral therapy for HIV.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("prednisolone")}; anti-IL-6 (siltuximab, tocilizumab) and rituximab — specialist, plain text. Antiretrovirals per HIV page.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: watch for lymphoma, Kaposi; IRIS-like flares.</li><li>Children: UCD more common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Single 5 cm mediastinal mass, well", "Excision — UCD"],["HIV patient, fever, nodes, splenomegaly", "Excision biopsy with HHV-8 stain; exclude lymphoma/TB"],["Thrombocytopenia, anasarca, fever", "Consider iMCD-TAFRO — urgent specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Organ failure, lymphoma (HHV-8), paraneoplastic pemphigus (UCD), death in TAFRO.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptoms, CRP, imaging; long-term anti-IL-6 often needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Castleman histology", [F.s("Count node regions; HHV-8, HIV"), F.a, F.d("Single region?"), F.b([["Yes", F.e("UCD — excision")], ["No", F.e("MCD — HHV-8: rituximab; idiopathic: anti-IL-6")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosis on FNA", "Missed/incorrect", "Excision biopsy"],["Not testing HIV/HHV-8", "Wrong treatment", "Always test"],["Missing lymphoma", "Delay", "Exclude mimics"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cure for unicentric Castleman?", "Surgical excision.")}
${qa("Intern/MO", "Virus linked to MCD?", "HHV-8 (KSHV).")}
${qa("Specialist", "First-line iMCD therapy?", "Siltuximab (or tocilizumab) ± steroids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Castleman disease review (PMC6245974) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6245974" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">van Rhee F, et al. International evidence-based consensus treatment guidelines for iMCD. Blood 2018 (via search summary). <a href="https://iris.unito.it/retrieve/e27ce42f-816b-2581-e053-d805fe0acbaa/van%20Rhee%20Blood%202018.pdf" target="_blank" rel="noopener">Blood</a></li>
<li id="ref-3">Consensus guidelines for unicentric Castleman disease (PubMed 33284946); Expert perspective 2026 (PubMed 40457814) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33284946/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, treatment", "<span class='warn'>Search summary</span>", "CDCN guidelines"],["TAFRO features, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cdcheck"]], "qc")}
` }
]
});
