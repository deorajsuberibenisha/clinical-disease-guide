/* Posterior tibial tendon dysfunction (progressive collapsing foot deformity) — NEW (batch N-342, 22 Dec 2026). Related: foot-pain-approach, plantar-fasciitis, hallux-valgus, sprain-adult, diabeticfoot-adult, obesity-adult, oa-adult, charcot-neuroarthropathy, achilles-tendinopathy, calcaneal-apophysitis. Sources (search summaries): StatPearls NBK542160 (PCFD terminology; commonest cause of adult acquired flatfoot; middle-aged; single-limb heel rise 8–10 normal, stage II unable; staging drives treatment; conservative activity modification, orthoses, PT, NSAIDs); PMC4367001; Cleveland Clinic; too-many-toes sign; PMC9781788 2022 scoping review of nonoperative care; heel-rise reliability debated (Durrant thesis). Risk factors, features, imaging, AFO/surgery recalled, marked. Calculator: pttdcalc. */
registerPage({
id: "posterior-tibial-tendon-dysfunction",
title: "Posterior tibial tendon dysfunction (progressive collapsing foot deformity)",
subtitle: "Failure of the tibialis posterior tendon causing progressive flattening of the arch; the commonest cause of adult acquired flatfoot, mainly in middle-aged women (via search summary). Via search summary: Most cannot do a single-leg heel raise by stage II; \"too many toes\" sign; Staging guides treatment; Early stages: activity modification, orthoses, physiotherapy, NSAIDs; Recalled: Risk factors: obesity, diabetes, hypertension, steroids, inflammatory arthritis; Medial ankle pain and swelling behind the medial malleolus; Later lateral pain (sinus tarsi impingement); Weight-bearing X-rays; ultrasound or MRI of the tendon; Ankle brace (AFO) for flexible deformity; surgery for failure or rigid deformity;",
age: "Middle-aged and older adults (women > men)", specs: ["ortho","rehab"],
keywords: ["posterior tibial tendon dysfunction","PTTD","progressive collapsing foot deformity","adult acquired flatfoot","single leg heel raise","too many toes sign","medial ankle pain swelling","arch collapse","foot orthosis","ankle foot orthosis","tibialis posterior tendinopathy","flatfoot surgery"],
related: ["foot-pain-approach","plantar-fasciitis","hallux-valgus","sprain-adult","diabeticfoot-adult","obesity-adult","oa-adult","charcot-neuroarthropathy","achilles-tendinopathy","calcaneal-apophysitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain and swelling behind the inner ankle with a flattening arch in a middle-aged woman — especially if she cannot rise onto tiptoe on that foot and you see "too many toes" from behind — is posterior tibial tendon dysfunction: start orthoses or an ankle brace, tibialis posterior strengthening and weight management early, image the tendon if uncertain, and refer to foot and ankle surgery if it is rigid or not improving.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Medial ankle.</p></div>
<div><h4>Sign</h4><p>No single heel raise.</p></div>
<div><h4>Look</h4><p>Too many toes.</p></div>
<div><h4>Early</h4><p>Orthosis, rehab.</p></div>
<div><h4>Rigid</h4><p>Surgery.</p></div>
<div><h4>Risk</h4><p>Obesity, diabetes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, walking on steep terrain loads the tibialis posterior — early arch support (even off-the-shelf) and strengthening help; rigid deformity needs orthopaedics ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~3% of women over 40 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypovascular zone degeneration → tendon elongation → spring ligament failure → hindfoot valgus.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Heel-rise reliability; staging systems.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Medial pain, swelling, arch collapse, hindfoot valgus, forefoot abduction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tarsal tunnel, OA midfoot, Charcot foot, tarsal coalition, inflammatory arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight-bearing X-rays; ultrasound/MRI tendon; glucose.</li></ul>
` },

{ id: "staging", title: "PTTD tool", html: `
<p>Enter details: the tool estimates stage.</p>
<div class="calc" data-calc="pttdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Orthosis, rehab, surgery by stage.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or ${dr("diclofenac")} short course; avoid steroid injection into tendon.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes with neuropathy: exclude Charcot (warm, swollen).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Warm swollen foot, neuropathy", "Charcot — offload urgently"],["Rigid flatfoot", "Surgical referral"],["Flexible, can heel raise", "Orthosis + rehab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rigid deformity, lateral impingement, ankle arthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Medial ankle pain + flat arch", [F.s("Single heel raise; flexibility"), F.a, F.d("Flexible?"), F.b([["Yes", F.e("Orthosis/AFO + rehab")], ["No", F.e("Surgery referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it ankle sprain", "Progression", "Heel raise test"],["Late orthosis", "Rigid deformity", "Early support"],["Steroid injection", "Rupture", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of adult flatfoot?", "PTTD.")}
${qa("Intern/MO", "Bedside test?", "Single-leg heel raise.")}
${qa("Specialist", "Sign from behind?", "Too many toes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls PTTD (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK542160/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">PTTD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4367001/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Nonoperative tibialis posterior tendinopathy scoping review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9781788/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tests, staging", "<span class='warn'>Search summary</span>", "StatPearls"],["Risk factors, AFO", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pttdcalc"]], "qc")}
` }
]
});
