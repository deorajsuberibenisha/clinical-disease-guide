/* Nail psoriasis — NEW (batch N-341, 22 Dec 2026). Related: psoriasis, psoriatic-arthritis, nail-disorders, fungal-skin, nail-lichen-planus, brittle-nail-syndrome, pincer-nail, yellow-nail-syndrome, dmard-monitoring, spondyloarthritis-adult. Sources (search summaries): Rigopoulos D et al. JAAD 2019 nail psoriasis consensus (few-nail ≤ 3; matrix → intralesional steroid; bed → topical steroid ± vitamin D analogue; systemic acitretin, MTX, ciclosporin, small molecules, biologics); GRAPPA 2021 update (J Rheumatol 2022 — biologics highest evidence; insufficient evidence for topicals; low for calcipotriol); NPF 2015 (PubMed 25471223); PMC8163925 (IL-23 ≈ TNF). Prevalence, PsA link, onychomycosis, NAPSI, nail care recalled, marked. Calculator: nailpsocalc. */
registerPage({
id: "nail-psoriasis",
title: "Nail psoriasis",
subtitle: "Psoriatic involvement of the nail matrix or bed (pitting, leukonychia, oil-drop spots, onycholysis, subungual hyperkeratosis, splinter haemorrhages) (via search summary). Via search summary: JAAD 2019 consensus: up to 3 nails is \"few-nail\" disease. Matrix disease: intralesional triamcinolone; nail-bed disease: topical steroid ± calcipotriol; Extensive disease or skin/joint involvement: systemic treatment (methotrexate, ciclosporin, acitretin, apremilast, biologics); GRAPPA 2021: strongest evidence for biologics (TNF, IL-12/23, IL-17, IL-23 inhibitors); topical evidence weak; Recalled: Present in about 50% with psoriasis and 80–90% with psoriatic arthritis; a strong predictor of PsA, so screen joints (PEST); Rule out onychomycosis (often coexists) with clipping or culture; Score severity with NAPSI; Keep nails short and avoid trauma (Koebner);",
age: "Adults and children with psoriasis", specs: ["derm","rheum"],
keywords: ["nail psoriasis","nail pitting","oil drop sign","onycholysis psoriasis","subungual hyperkeratosis","NAPSI","psoriatic arthritis predictor","intralesional triamcinolone nail","calcipotriol nail","biologics nail psoriasis","onychomycosis differential","few nail disease"],
related: ["psoriasis","psoriatic-arthritis","nail-disorders","fungal-skin","nail-lichen-planus","brittle-nail-syndrome","pincer-nail","yellow-nail-syndrome","dmard-monitoring","spondyloarthritis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pits, white spots, oily yellow-brown patches, lifting or thickening of the nails in someone with psoriasis is nail psoriasis: send a clipping to exclude fungus, screen for psoriatic arthritis (nail disease is a strong predictor), keep nails short and protected, inject triamcinolone for matrix disease in a few nails, use topical steroid ± calcipotriol for nail-bed changes, and consider systemic or biologic therapy for many nails or joint/skin disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Pits, oil drops.</p></div>
<div><h4>Exclude</h4><p>Fungus.</p></div>
<div><h4>Screen</h4><p>Arthritis.</p></div>
<div><h4>Few nails</h4><p>Injection/topical.</p></div>
<div><h4>Many</h4><p>Systemic/biologic.</p></div>
<div><h4>Care</h4><p>Short, protected.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, biologics are rarely available — methotrexate is the practical systemic choice for extensive nail disease with arthritis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~50% of psoriasis patients; up to 90% with PsA (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Matrix inflammation → pitting/leukonychia; bed → onycholysis, oil drops; enthesis link to DIP joint.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Topical efficacy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pitting, oil-drop, onycholysis, hyperkeratosis, crumbling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Onychomycosis, lichen planus, trauma, eczema, alopecia areata pits.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clipping for fungus; NAPSI; joint exam ± imaging.</li></ul>
` },

{ id: "staging", title: "Nail psoriasis tool", html: `
<p>Enter details: the tool suggests treatment tier.</p>
<div class="calc" data-calc="nailpsocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Nail care; local therapy; systemic for extensive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical steroid ± calcipotriol; intralesional triamcinolone; ${dr("methotrexate")}, ${dr("ciclosporin")}, acitretin, biologics (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: topical first.</li><li>Pregnancy: avoid methotrexate/acitretin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clipping grows Trichophyton", "Treat fungus too"],["DIP pain and swelling", "PsA — rheumatology"],["10 nails, skin clear", "Systemic/biologic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pain, function loss, PsA progression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>NAPSI every 3–6 months (nails grow slowly).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nail changes in psoriasis", [F.s("Exclude fungus; check joints"), F.a, F.d("≤ 3 nails, no PsA?"), F.b([["Yes", F.e("Intralesional/topical")], ["No", F.e("Systemic/biologic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antifungals without test", "Wrong treatment", "Clipping"],["Ignoring joints", "Missed PsA", "Ask/examine"],["Expecting fast results", "Abandoned treatment", "6–12 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Pitting.")}
${qa("Intern/MO", "Linked condition?", "Psoriatic arthritis.")}
${qa("Specialist", "Matrix disease, few nails?", "Intralesional triamcinolone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GRAPPA nail psoriasis update (via search summary). <a href="https://www.jrheum.org/content/jrheum/50/3/433.full.pdf" target="_blank" rel="noopener">J Rheumatol</a></li>
<li id="ref-2">Nail psoriasis biologics review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8163925/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NPF nail psoriasis recommendations (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25471223/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment tiers", "<span class='warn'>Search summary</span>", "JAAD/GRAPPA"],["Prevalence, PsA", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nailpsocalc"]], "qc")}
` }
]
});
