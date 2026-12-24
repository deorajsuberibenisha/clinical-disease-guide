/* Erythema dyschromicum perstans (ashy dermatosis) — NEW (batch N-337, 22 Dec 2026). Related: hyperpigmentation-approach, lichen-planus, drug-eruptions, adrenal-insufficiency, leprosy, vitiligo, naevus-of-ota, idiopathic-guttate-hypomelanosis, melasma, erythema-ab-igne. Sources (search summaries): Leung N et al. EDP systematic review (Int J Womens Dermatol 2018 — NB-UVB and tacrolimus effective, minimal side effects; clofazimine effective with significant side effects; EDP/ashy dermatosis same condition consensus); 2019 review (PMC6322153 — relationship debated; clofazimine most successful systemic; dapsone, griseofulvin, HCQ, isoniazid, steroids in few cases; types III–V; female predominance; no RCTs); DermNet NZ; Asian case series (poor response). Border, differentials, triggers, course recalled, marked. Calculator: edpcalc. */
registerPage({
id: "erythema-dyschromicum-perstans",
title: "Erythema dyschromicum perstans (ashy dermatosis)",
subtitle: "Slowly spreading ash-grey macules on the trunk, neck and arms in skin types III–V, more often in women (via search summary). Many regard it as the same condition as ashy dermatosis. Via search summary: No RCTs; NB-UVB and tacrolimus effective with few side effects; Clofazimine effective but poorly tolerated; dapsone, hydroxychloroquine and isoniazid are used in a few cases; Recalled: Early lesions may have a raised red border; Differentials: lichen planus pigmentosus (face/folds, itch), fixed drug eruption, post-inflammatory hyperpigmentation, Addison disease, leprosy; Possible triggers: ammonium nitrate, drugs, HCV; Often persists in adults; may resolve in children;",
age: "Young adults; Fitzpatrick III–V (Latin American, Asian)", specs: ["derm"],
keywords: ["erythema dyschromicum perstans","ashy dermatosis","ash grey macules trunk","acquired dermal macular hyperpigmentation","lichen planus pigmentosus differential","fixed drug eruption differential","clofazimine pigmentation","tacrolimus pigment","NB-UVB pigmentation","skin of colour hyperpigmentation","Addison disease differential","erythematous border macules"],
related: ["hyperpigmentation-approach","lichen-planus","drug-eruptions","adrenal-insufficiency","leprosy","vitiligo","naevus-of-ota","idiopathic-guttate-hypomelanosis","melasma","erythema-ab-igne"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Slowly spreading, symmetrical, ash-grey to blue-grey flat patches on the trunk, neck and arms in a person with brown skin, without preceding rash or itch, suggest erythema dyschromicum perstans (ashy dermatosis): review drugs (fixed drug eruption), check for Addison disease and leprosy if features suggest, consider biopsy, and discuss limited options (topical tacrolimus, NB-UVB; clofazimine specialist) with realistic expectations.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Ash-grey macules.</p></div>
<div><h4>Site</h4><p>Trunk, neck, arms.</p></div>
<div><h4>Who</h4><p>Skin III–V.</p></div>
<div><h4>Exclude</h4><p>FDE, Addison.</p></div>
<div><h4>Treat</h4><p>Tacrolimus, NB-UVB.</p></div>
<div><h4>Course</h4><p>Chronic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ashy grey patches cause concern; check drug history and sensation (leprosy); clofazimine is available through the leprosy programme but use for EDP is specialist-only ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; commoner in Latin America and Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lichenoid interface dermatitis with dermal melanophages.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Relationship to ashy dermatosis and LPP.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic grey macules; early erythematous border.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lichen planus pigmentosus, FDE, PIH, Addison, leprosy, drug pigmentation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy if uncertain; cortisol if systemic features.</li></ul>
` },

{ id: "staging", title: "Ashy dermatosis tool", html: `
<p>Enter details: the tool helps sort grey pigmentation.</p>
<div class="calc" data-calc="edpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude mimics; trial topical/phototherapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical tacrolimus; ${dr("clofazimine")} (specialist; causes red-brown discolouration); ${dr("hydroxychloroquine")} (case reports).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: higher chance of spontaneous resolution.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurs at same site after drug", "Fixed drug eruption"],["Pigmented gums, fatigue", "Addison — cortisol"],["Facial, itchy", "Lichen planus pigmentosus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic and psychological.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6 months on treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ash-grey macules", [F.s("Drug history; systemic features"), F.a, F.d("Mimic likely?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("EDP — tacrolimus/NB-UVB")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Hydroquinone", "Ineffective (dermal)", "Explain"],["Missing FDE", "Re-exposure", "Drug history"],["Missing Addison", "Crisis", "Ask symptoms"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Colour?", "Ash-grey.")}
${qa("Intern/MO", "Main mimic?", "Fixed drug eruption.")}
${qa("Specialist", "Systemic with best response?", "Clofazimine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EDP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6322153/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EDP systematic review (via search summary). <a href="https://doaj.org/article/10fdecc81ed2423b84f16376ecc479a2" target="_blank" rel="noopener">IJWD</a></li>
<li id="ref-3">DermNet EDP (via search summary). <a href="https://www.dermnetnz.org/topics/erythema-dyschromicum-perstans" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, populations", "<span class='warn'>Search summary</span>", "Reviews"],["Mimics, triggers", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "edpcalc"]], "qc")}
` }
]
});
