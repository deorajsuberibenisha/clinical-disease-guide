/* Nail lichen planus — NEW (batch N-341, 22 Dec 2026). Related: lichen-planus, nail-disorders, nail-psoriasis, brittle-nail-syndrome, hepatitis-c-serology, oral-lesions, lichen-planus-pigmentosus, frontal-fibrosing-alopecia, hair-loss, pincer-nail. Sources (search summaries): Iorizzo M et al. Isolated nail lichen planus: expert consensus on treatment of the classical form (JAAD 2020; PubMed 32112995 — IL and IM triamcinolone first-line; oral retinoids second; immunosuppressants; topicals poor; permanent destruction risk); EMJ Dermatol 2025 review (pterygium, anonychia irreversible; IL steroids mainstay early; systemic steroids relapse); Cutis trachyonychia review (childhood LP trachyonychia resolves; IL triamcinolone 2.5–3 mg/mL); case series PMC10687541/PMC10951446 (pterygium; tofacitinib). Prevalence, exam, biopsy, HCV recalled, marked. Calculator: nlpcalc. */
registerPage({
id: "nail-lichen-planus",
title: "Nail lichen planus",
subtitle: "Lichen planus of the nail matrix, causing thinning, longitudinal ridging, splitting, trachyonychia, dorsal pterygium and anonychia (via search summary). It can cause permanent nail destruction. Via search summary: 2020 expert consensus: first-line intralesional and/or intramuscular triamcinolone; oral retinoids second line; immunosuppressants (JAK inhibitor case reports); Topicals work poorly; Treat early, before pterygium forms; Childhood trachyonychia often resolves on its own; Recalled: Affects about 10% of people with lichen planus, but can be isolated; Examine the mouth, skin and genitals; Biopsy of the nail matrix confirms; Check hepatitis C;",
age: "Adults (5th–6th decade); children (trachyonychia)", specs: ["derm"],
keywords: ["nail lichen planus","nail thinning ridging","dorsal pterygium","anonychia","trachyonychia","twenty nail dystrophy","intralesional triamcinolone nail","intramuscular triamcinolone","oral retinoid nails","nail matrix biopsy","scarring nail disease","lichen planus nails children"],
related: ["lichen-planus","nail-disorders","nail-psoriasis","brittle-nail-syndrome","hepatitis-c-serology","oral-lesions","lichen-planus-pigmentosus","frontal-fibrosing-alopecia","hair-loss","pincer-nail"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Thinning, ridged, split nails — especially with a wing of skin growing into the nail (pterygium) — can be lichen planus of the nail, which scars permanently if untreated: look for oral, skin or genital lichen planus, arrange a nail biopsy, and start triamcinolone early (intralesional or intramuscular) via dermatology; check hepatitis C.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Thin, ridged nails.</p></div>
<div><h4>Danger</h4><p>Pterygium.</p></div>
<div><h4>Check</h4><p>Mouth, skin.</p></div>
<div><h4>Confirm</h4><p>Biopsy.</p></div>
<div><h4>Treat</h4><p>Early triamcinolone.</p></div>
<div><h4>Child</h4><p>Trachyonychia resolves.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, nail LP is easily mislabelled as fungal — refer early to dermatology at JDWNRH to prevent permanent nail loss ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~10% of LP patients (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>T-cell attack on nail matrix → atrophy, scarring.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Systemic vs intralesional first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ridging, thinning, splitting, pterygium, trachyonychia, anonychia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Psoriasis, onychomycosis, alopecia areata, brittle nails, trauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Nail matrix biopsy; fungal clipping; HCV.</li></ul>
` },

{ id: "staging", title: "Nail LP tool", html: `
<p>Enter details: the tool rates urgency.</p>
<div class="calc" data-calc="nlpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early steroids; retinoids second line.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Intralesional/IM triamcinolone; ${dr("prednisolone")} short course for rapid progression; acitretin (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with trachyonychia: often observe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pterygium forming", "Urgent treatment"],["10-nail roughness, child", "Trachyonychia — reassure"],["Oral erosions + nails", "Systemic treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent nail loss, pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly during injections; 3-monthly after.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nail thinning/ridging", [F.s("Look for LP elsewhere; biopsy"), F.a, F.d("Nail LP?"), F.b([["Yes", F.e("Early triamcinolone")], ["No", F.e("Other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as fungus", "Delay, scarring", "Biopsy"],["Topical only", "Poor effect", "Intralesional/IM"],["Waiting", "Pterygium", "Treat early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Scarring sign?", "Dorsal pterygium.")}
${qa("Intern/MO", "First-line?", "Triamcinolone.")}
${qa("Specialist", "Second-line?", "Oral retinoids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nail LP expert consensus 2020 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32112995/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Nail LP review 2025 (via search summary). <a href="https://www.emjreviews.com/wp-content/uploads/2025/10/Nail-Lichen-Planus-A-Comprehensive-Review-of-Clinical-Features-Histopathology-and-Current-Treatment.pdf" target="_blank" rel="noopener">EMJ</a></li>
<li id="ref-3">Trachyonychia review (via search summary). <a href="https://www.mdedge.com/content/trachyonychia-case-report-and-review-manifestations-associations-and-treatments" target="_blank" rel="noopener">MDedge</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment tiers", "<span class='warn'>Search summary</span>", "Consensus"],["Prevalence, tests", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nlpcalc"]], "qc")}
` }
]
});
