/* Hallux sesamoid disorders (sesamoiditis, fracture, avascular necrosis) — NEW (batch N-344, 22 Dec 2026). Related: turf-toe, metatarsalgia, hallux-valgus, stress-fractures, morton-neuroma, foot-pain-approach, gout-adult, ra-adult, posterior-ankle-impingement, haglund-syndrome. Sources (search summaries): Sesamoid disorders reviews (PMC4017307 — imaging distinguishes bipartite vs non-union; PMC5344861 — acute fracture vs bipartite by bone scan/MRI; early MRI; bipartite diastasis); Indographics 2022 pictorial (sesamoiditis diagnosis of exclusion; normal X-ray; AVN early scintigraphic uptake); MSD Manual (offloading pads, thick soles, orthotics); WJO 2014 (activity modification, padding, orthosis; single sesamoid resection; both → MTP fusion to avoid clawing); systematic review (no standard conservative guideline); PMC12608295 (ESWT/PRP). Signs, axial view, pads, boot for fracture, gout/RA recalled, marked. Calculator: sesamoidcalc. */
registerPage({
id: "hallux-sesamoiditis",
title: "Hallux sesamoid disorders (sesamoiditis, fracture, avascular necrosis)",
subtitle: "Pain under the first metatarsal head from inflammation, stress fracture, bipartite separation or avascular necrosis of the sesamoids (dancers, runners, high-arched feet) (via search summary). Via search summary: Sesamoiditis is often a diagnosis of exclusion; X-rays are usually normal; MRI or bone scan separates fracture from a bipartite sesamoid; bone scan detects AVN early; Management is conservative: offloading pads, thick soles, orthotics; Excise one sesamoid if refractory (not both, which causes clawing; fuse instead); Recalled: Pain on dorsiflexing the big toe and direct pressure; Sesamoid (axial) X-ray view; Dancer's pad or J-pad; stiff sole or rocker; boot for fracture (6–8 weeks); Exclude gout and RA;",
age: "Adolescents and adults; dancers, runners", specs: ["ortho","rehab"],
keywords: ["sesamoiditis","hallux sesamoid pain","ball of foot pain big toe","sesamoid fracture","bipartite sesamoid","sesamoid avascular necrosis","dancer's pad","offloading pad","sesamoid axial view","forefoot pain dancer","sesamoidectomy","high arch forefoot pain"],
related: ["turf-toe","metatarsalgia","hallux-valgus","stress-fractures","morton-neuroma","foot-pain-approach","gout-adult","ra-adult","posterior-ankle-impingement","haglund-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain under the ball of the big toe, worse when the toe is bent upward or on push-off — in a dancer, runner or someone with high arches — points to a sesamoid problem: X-ray with a sesamoid view, use a dancer's pad, thick-soled or rocker shoe and orthotic to offload, obtain an MRI if pain persists (to find fracture or avascular necrosis), boot a fracture for 6–8 weeks, and refer for single-sesamoid excision only if all else fails.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Under big toe.</p></div>
<div><h4>X-ray</h4><p>Sesamoid view.</p></div>
<div><h4>Offload</h4><p>Dancer's pad.</p></div>
<div><h4>MRI</h4><p>Fracture vs bipartite.</p></div>
<div><h4>Fracture</h4><p>Boot 6–8 weeks.</p></div>
<div><h4>Last resort</h4><p>Excise one.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a felt or foam pad cut around the sesamoid offloads it cheaply; MRI is at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Medial (tibial) sesamoid more often affected (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive loading → inflammation, stress fracture, AVN.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of ESWT/PRP.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Localised plantar tenderness; pain with passive dorsiflexion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Turf toe, metatarsalgia, gout, hallux rigidus, Morton neuroma (more lateral).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray incl. axial; MRI/bone scan; urate if acute red.</li></ul>
` },

{ id: "staging", title: "Sesamoid tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="sesamoidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Offloading; immobilise fracture; surgery rare.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} short course.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes with neuropathy: ulcer risk — protect.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Persisting > 3 months", "MRI for AVN/fracture"],["Both sesamoids diseased", "MTP fusion over excision"],["Red hot joint", "Gout"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Non-union, AVN, hallux deformity after excision.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Plantar big toe pain", [F.s("X-ray incl. axial"), F.a, F.d("Fracture/AVN on MRI?"), F.b([["No", F.e("Offloading pad, rocker shoe")], ["Yes", F.e("Boot; specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling bipartite a fracture", "Overtreatment", "Compare sides/MRI"],["Excising both sesamoids", "Claw toe", "Avoid"],["No offloading", "Persistence", "Pad"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commoner sesamoid?", "Medial (tibial).")}
${qa("Intern/MO", "Offload with?", "Dancer's pad.")}
${qa("Specialist", "Why not excise both?", "Clawing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sesamoid disorders review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4017307/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Sesamoid fracture vs bipartite (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5344861/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MSD Manual sesamoiditis (via search summary). <a href="https://www.msdmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/sesamoiditis" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, pads", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sesamoidcalc"]], "qc")}
` }
]
});
