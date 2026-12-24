/* Frontal fibrosing alopecia (FFA) — NEW (batch N-300, 22 Dec 2026). Related: hair-loss, lichen-planus, cutaneous-lupus, body-dysmorphic-disorder, menopause-adult, contact-dermatitis, photodermatoses, sle-adult, morphoea, pcos-adult. Sources (search summaries): Starace 2024 narrative review (clinical, trichoscopic, histopathologic criteria); PMC8122646 (JCM 2021 — biopsy definitive; trichoscopy early); Springer Dermatol Ther 2024 (no consensus; 5-ARIs most promising; HCQ, tetracyclines, topical steroids, calcineurin inhibitors, minoxidil, JAK inhibitors; clobetasol + dutasteride 37.3% stabilisation); AAD patient page (early treatment; finasteride/dutasteride unsafe in pregnancy). Demographics, lonely hairs, facial papules, sunscreen debate recalled, marked. Calculator: ffacalc. */
registerPage({
id: "frontal-fibrosing-alopecia",
title: "Frontal fibrosing alopecia (FFA)",
subtitle: "A primary lymphocytic scarring alopecia, regarded as a variant of lichen planopilaris. It causes progressive symmetrical recession of the frontotemporal hairline, frequently with eyebrow loss (via search summary). Mostly postmenopausal women, but increasingly seen in premenopausal women and men (recalled). Features (recalled): A band of pale, shiny atrophic skin lacking follicular openings; \"Lonely hairs\" left in front of the new hairline; Facial papules (vellus follicle involvement); loss of body hair; lichen planus pigmentosus; Diagnosis (via search summary): clinical features plus trichoscopy (absent follicular openings, perifollicular erythema and scale). Scalp biopsy is the definitive test, particularly early. Treatment (via search summary): no consensus; the aim is to halt progression because lost hair does not regrow. 5-alpha-reductase inhibitors (finasteride, dutasteride) seem most promising; contraindicated in pregnancy; Hydroxychloroquine and tetracyclines (doxycycline); Topical or intralesional steroids, topical calcineurin inhibitors; Minoxidil; JAK inhibitors and others emerging; Combinations (for example clobetasol plus dutasteride) are reported to stabilise disease; Eyebrow: intralesional steroid; Camouflage, wigs and psychological support. Some advise avoiding leave-on facial products and sunscreens on the hairline, though this is controversial (recalled);",
age: "Adults (mostly postmenopausal women)", specs: ["derm"],
keywords: ["frontal fibrosing alopecia","receding frontal hairline women","eyebrow loss scarring alopecia","lichen planopilaris variant","lonely hairs trichoscopy","perifollicular erythema scale","scarring alopecia biopsy","dutasteride finasteride FFA","hydroxychloroquine doxycycline alopecia","facial papules vellus hair","postmenopausal hair loss","intralesional triamcinolone eyebrows"],
related: ["hair-loss","lichen-planus","cutaneous-lupus","body-dysmorphic-disorder","menopause-adult","contact-dermatitis","photodermatoses","sle-adult","morphoea","pcos-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A postmenopausal woman with a slowly receding frontotemporal hairline, a pale band of skin without follicles, "lonely hairs" and eyebrow loss has frontal fibrosing alopecia — confirm with trichoscopy or biopsy, explain that lost hair will not regrow, and start treatment early to halt progression (5-alpha-reductase inhibitors, hydroxychloroquine or doxycycline, plus topical/intralesional steroids), with psychological support.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Hairline</h4><p>Frontotemporal recession.</p></div>
<div><h4>Eyebrows</h4><p>Lost.</p></div>
<div><h4>Scarring</h4><p>Yes.</p></div>
<div><h4>Confirm</h4><p>Trichoscopy, biopsy.</p></div>
<div><h4>Drugs</h4><p>5-ARI, HCQ.</p></div>
<div><h4>Goal</h4><p>Stop progression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, trichoscopy is available at JDWNRH dermatology; finasteride and hydroxychloroquine are relatively affordable — counsel women of childbearing potential about pregnancy avoidance on 5-alpha-reductase inhibitors ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Increasing incidence worldwide ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphocytic attack on follicle stem cells (bulge) → fibrosis; hormonal and environmental factors suspected.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best first-line agent; role of cosmetics/sunscreens.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hairline recession, eyebrow loss, itch or burning, facial papules.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Androgenetic alopecia, traction alopecia, alopecia areata (ophiasis), discoid lupus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Trichoscopy, scalp biopsy, measure hairline distance (photos).</li></ul>
` },

{ id: "staging", title: "FFA assessment tool", html: `
<p>Enter values: the tool tracks progression and suggests treatment.</p>
<div class="calc" data-calc="ffacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>5-ARI, HCQ, steroids, calcineurin inhibitors.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Finasteride; dutasteride; ${dr("hydroxychloroquine")}; ${dr("doxycycline")}; intralesional triamcinolone.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Premenopausal women: contraception with 5-ARIs.</li><li>Men: beard/sideburn involvement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Progressing despite HCQ", "Add dutasteride"],["Distress over eyebrows", "Intralesional steroid, cosmetic tattoo, support"],["Young woman wishing pregnancy", "Avoid 5-ARIs; HCQ/topicals"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent hair loss, psychological distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hairline measurement and photos every 6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Receding hairline + eyebrow loss", [F.s("Trichoscopy"), F.a, F.d("Absent follicular openings + perifollicular scale?"), F.b([["Yes", F.e("FFA — biopsy, treat early")], ["No", F.e("Androgenetic/traction alopecia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled as ageing", "Progression", "Check eyebrows, trichoscopy"],["Promising regrowth", "False hope", "Aim: stabilise"],["5-ARI without contraception", "Fetal risk", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Type of alopecia?", "Scarring (lymphocytic).")}
${qa("Intern/MO", "Associated loss?", "Eyebrows.")}
${qa("Specialist", "Most promising drug class?", "5-alpha-reductase inhibitors.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Starace M et al. FFA review (2024) (via search summary). <a href="https://cris.unibo.it/retrieve/57a04dc0-77d8-4b7f-8e94-cc514d242a70/Starace_2024.pdf" target="_blank" rel="noopener">Unibo</a></li>
<li id="ref-2">FFA review (J Clin Med 2021) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8122646/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">FFA treatment review (Dermatol Ther 2024) (via search summary). <a href="https://link.springer.com/article/10.1007/s13555-024-01186-0" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment", "<span class='warn'>Search summary</span>", "Reviews, AAD"],["Demographics, signs, cosmetics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ffacalc"]], "qc")}
` }
]
});
