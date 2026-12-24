/* Eosinophilic fasciitis (Shulman syndrome) — NEW (batch N-299, 22 Dec 2026). Related: systemic-sclerosis, morphoea, scleroderma-ctd, eosinophilia-approach, hypereosinophilic-syndrome, myositis-adult, carpal-tunnel-adult, pancytopenia-aplastic, compartment-adult, raynaud-phenomenon. Sources (search summaries): Eosinophilic fasciitis new developments review 2025 (PubMed 40452121 — MRI may suffice; corticosteroids cornerstone; early treatment); PMC11922073, PMC8719132 (groove sign, sequential skin manifestations, full-thickness biopsy reference, eosinophils absent chronic/after steroids); Curr Rheumatol Rep (Springer); MSD/Merck Manual. Demographics, associations, dosing and other steroid-sparing agents recalled, marked. Calculator: eosfcalc. */
registerPage({
id: "eosinophilic-fasciitis",
title: "Eosinophilic fasciitis (Shulman syndrome)",
subtitle: "A rare scleroderma-like inflammatory fibrosis of the fascia, characterised by symmetrical, painful oedema then induration of the limbs, sparing the hands, feet and face (recalled). It often follows strenuous exercise or trauma. There is no Raynaud phenomenon, no nailfold capillary change and no visceral involvement, which distinguishes it from systemic sclerosis. Signs (via search summary): \"Groove sign\": a linear depression along superficial veins, accentuated on limb elevation; Peau d'orange as fibrosis develops; Morphoea-like plaques in some; Joint contractures and carpal tunnel syndrome may develop; Associations (recalled): peripheral eosinophilia (common, but may be absent); hypergammaglobulinaemia; raised ESR; haematological disorders (aplastic anaemia, myelodysplasia, lymphoma); drugs such as checkpoint inhibitors. Diagnosis (via search summary): full-thickness en bloc biopsy (skin to fascia to muscle) is the reference standard, showing thickened inflamed fascia with lymphocytes, plasma cells and eosinophils. Eosinophils may be absent in chronic or treated disease. MRI shows fascial thickening and enhancement; use it when biopsy is non-diagnostic and to guide the biopsy site. Treatment (via search summary): early systemic corticosteroids are the cornerstone (prednisolone about 1 mg/kg, or IV methylprednisolone pulses, recalled). Methotrexate is the usual steroid-sparing agent; others are mycophenolate, IVIG, tocilizumab and JAK inhibitors. Add physiotherapy to prevent contractures. Delayed treatment risks permanent fibrosis.",
age: "Adults (30–60 years)", specs: ["rheum","derm"],
keywords: ["eosinophilic fasciitis","Shulman syndrome","groove sign veins limb elevation","peau d'orange induration limbs","scleroderma mimic no Raynaud","full-thickness biopsy fascia","MRI fascial thickening enhancement","peripheral eosinophilia hypergammaglobulinaemia","strenuous exercise onset induration","corticosteroids methotrexate fasciitis","joint contractures carpal tunnel","haematological malignancy association"],
related: ["systemic-sclerosis","morphoea","scleroderma-ctd","eosinophilia-approach","hypereosinophilic-syndrome","myositis-adult","carpal-tunnel-adult","pancytopenia-aplastic","compartment-adult","raynaud-phenomenon"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rapid symmetrical painful swelling and then woody induration of the arms and legs, with a groove along veins, sparing the hands and face, without Raynaud — often after heavy exertion and with eosinophilia — is eosinophilic fasciitis; confirm with MRI and full-thickness biopsy, screen for haematological disease, and start corticosteroids early (plus methotrexate) with physiotherapy to prevent contractures.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Groove sign.</p></div>
<div><h4>Spared</h4><p>Hands, face.</p></div>
<div><h4>No</h4><p>Raynaud.</p></div>
<div><h4>Test</h4><p>Full-thickness biopsy.</p></div>
<div><h4>MRI</h4><p>Fascial enhancement.</p></div>
<div><h4>Treat</h4><p>Steroids + MTX.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI and deep biopsy are available at JDWNRH; eosinophilia in Bhutan is often parasitic — treat with albendazole if indicated, but do not delay steroids once fasciitis is confirmed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; under-recognised scleroderma mimic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune-mediated fascial inflammation → fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for biopsy if MRI typical.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painful oedema, induration, contractures, fatigue, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Systemic sclerosis, morphoea, eosinophilia-myalgia, scleroedema, nephrogenic systemic fibrosis, lymphoedema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (eosinophils), ESR, immunoglobulins, MRI, biopsy, blood film ± marrow.</li></ul>
` },

{ id: "staging", title: "Eosinophilic fasciitis tool", html: `
<p>Tick features: the tool estimates likelihood and plan.</p>
<div class="calc" data-calc="eosfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroids, MTX, physiotherapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("methotrexate")}; ${dr("hydroxychloroquine")} (some).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: good response.</li><li>Haematological disease: treat underlying.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woody forearms after marathon training", "MRI + biopsy"],["Relapse on steroid taper", "Add methotrexate"],["Cytopenias with fasciitis", "Marrow assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contractures, carpal tunnel, morphoea, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Skin score, joint range, MRI response.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symmetrical limb induration", [F.s("Raynaud/hand involvement?"), F.a, F.d("No — groove sign, eosinophilia?"), F.b([["Yes", F.e("MRI + biopsy — EF, steroids")], ["No", F.e("Systemic sclerosis work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as scleroderma", "Wrong prognosis", "Check hands, Raynaud"],["Superficial punch biopsy", "Misses fascia", "Full-thickness"],["Delayed steroids", "Contractures", "Treat early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key sign?", "Groove sign.")}
${qa("Intern/MO", "Diagnostic test?", "Full-thickness biopsy.")}
${qa("Specialist", "Steroid-sparing agent?", "Methotrexate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Eosinophilic fasciitis: new developments (2025) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40452121/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EF review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8719132/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Merck Manual. Eosinophilic fasciitis (via search summary). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/eosinophilic-fasciitis" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Signs, biopsy, MRI, steroids", "<span class='warn'>Search summary</span>", "Reviews"],["Associations, dosing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eosfcalc"]], "qc")}
` }
]
});
