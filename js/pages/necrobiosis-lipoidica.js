/* Necrobiosis lipoidica — NEW (batch N-300, 22 Dec 2026). Related: diabetes-skin-manifestations, granuloma-annulare, dm-adult, type-1-diabetes-adult, leg-ulcer-approach, skin-cancer, morphoea, stasis-dermatitis, wounds, sarcoidosis. Sources (search summaries): PCDS UK clinical guidance (updated 2022 — potent topical steroid to leading edge not atrophic centre; intralesional steroids increase ulceration; short-term ciclosporin; urgent referral of suspicious lesions); Peckruhn M et al. Update: treatment of NL (2017, PubMed 28214312 — PUVA, PDT, fumaric acid esters most data; no clear second line); 2013 review PMC3401767 (ulceration up to 35%; SCC uncertain mechanism; no satisfactory treatment); tacrolimus case study. Diabetes association figures, pentoxifylline, antimalarials, TNF inhibitors recalled, marked. Calculator: nlcalc. */
registerPage({
id: "necrobiosis-lipoidica",
title: "Necrobiosis lipoidica",
subtitle: "A chronic granulomatous skin disease: yellow-brown atrophic plaques with a violaceous raised edge, telangiectasia and a shiny centre, usually on the shins, more common in women. Associated with diabetes (historically about two thirds; it may precede diabetes) and also seen without diabetes (recalled). Course: chronic and often indolent. Ulceration occurs in up to 35%, especially after trauma (via search summary). Rarely, squamous cell carcinoma develops in long-standing or ulcerated lesions. Diagnosis: usually clinical; biopsy if atypical (palisading granulomas with layered necrobiosis). Check HbA1c or glucose. Management (via search summary; UK PCDS guidance and reviews): Protect from trauma; stop smoking; optimise diabetes (does not reliably change lesions); Potent topical steroid applied to the active inflammatory edge only (not the atrophic centre); or topical tacrolimus; Intralesional steroids to the edge (risk of ulceration); Refractory: topical PUVA, photodynamic therapy, fumaric acid esters, short-term ciclosporin, pentoxifylline, antimalarials, TNF inhibitors (data are weak; no clear second line); Ulcers: wound care, compression if venous disease (check ABPI); refer non-healing ulcers; Urgently refer and biopsy any nodule or non-healing ulcer to exclude SCC;",
age: "Adults (women; any age with diabetes)", specs: ["derm","endo"],
keywords: ["necrobiosis lipoidica","yellow-brown atrophic plaques shins","diabetes skin lesion","granulomatous dermatitis palisading","ulceration necrobiosis","squamous cell carcinoma chronic ulcer","potent topical steroid active edge","topical tacrolimus","PUVA photodynamic therapy NL","telangiectasia shiny shin plaque","granuloma annulare differential","pentoxifylline ciclosporin"],
related: ["diabetes-skin-manifestations","granuloma-annulare","dm-adult","type-1-diabetes-adult","leg-ulcer-approach","skin-cancer","morphoea","stasis-dermatitis","wounds","sarcoidosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Shiny yellow-brown atrophic plaques with a violaceous edge on the shins — often in a woman with diabetes — are necrobiosis lipoidica; protect from trauma, check glucose, apply a potent topical steroid or tacrolimus to the active edge only, consider PUVA/PDT or systemic agents for refractory disease, manage ulcers carefully, and biopsy any nodule or non-healing ulcer for squamous cell carcinoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>Shins.</p></div>
<div><h4>Look</h4><p>Yellow, atrophic.</p></div>
<div><h4>Link</h4><p>Diabetes.</p></div>
<div><h4>Ulcers</h4><p>Up to 35%.</p></div>
<div><h4>Treat</h4><p>Steroid to edge.</p></div>
<div><h4>Watch</h4><p>SCC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, NL in people with diabetes may be mistaken for fungal infection — biopsy if unsure; potent topical steroids are available, and non-healing ulcers should be referred to dermatology at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects ~0.3–1.2% of people with diabetes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Microangiopathy and collagen degeneration with granulomatous inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Second-line choice.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless plaques; pain if ulcerated; reduced sensation in plaque.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Granuloma annulare, sarcoidosis, morphoea, diabetic dermopathy, stasis dermatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HbA1c, biopsy if atypical, ABPI if ulcerated.</li></ul>
` },

{ id: "staging", title: "NL management tool", html: `
<p>Tick features: the tool suggests treatment.</p>
<div class="calc" data-calc="nlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Topical/intralesional steroids, phototherapy, systemic agents, wound care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Potent topical steroid; tacrolimus; ${dr("ciclosporin")}; ${dr("pentoxifylline")}; ${dr("hydroxychloroquine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with T1DM: screen skin.</li><li>Pregnancy: topical only.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulcerated NL after minor knock", "Wound care, ABPI, avoid intralesional"],["Nodule in old plaque", "Urgent biopsy — SCC"],["Progressive despite steroid", "PUVA/PDT referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulceration, infection, SCC, cosmetic distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Periodic skin review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Yellow atrophic shin plaque", [F.s("Check glucose; biopsy if atypical"), F.a, F.d("Ulcer/nodule?"), F.b([["Yes", F.e("Wound care; biopsy nodule")], ["No", F.e("Topical steroid to edge/tacrolimus")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroid to atrophic centre", "More atrophy", "Edge only"],["Ignoring non-healing ulcer", "Missed SCC", "Biopsy"],["Antifungals", "Ineffective", "Recognise NL"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "Shins.")}
${qa("Intern/MO", "Associated disease?", "Diabetes.")}
${qa("Specialist", "Malignant complication?", "Squamous cell carcinoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PCDS. Necrobiosis lipoidica guidance (via search summary). <a href="https://pcds.org.uk/clinical-guidance/necrobiosis-lipoidica" target="_blank" rel="noopener">PCDS</a></li>
<li id="ref-2">Peckruhn M et al. Treatment of NL update (2017) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28214312/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NL review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3401767/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, ulceration, SCC", "<span class='warn'>Search summary</span>", "PCDS, reviews"],["Diabetes figures, systemic agents", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nlcalc"]], "qc")}
` }
]
});
