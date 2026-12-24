/* Bipartite patella (symptomatic) — NEW (batch N-346, 22 Dec 2026). Related: patellofemoral-pain, patellar-tendinopathy, sinding-larsen-johansson, osgood-schlatter, knee-pain-adult, discoid-meniscus, patellar-dislocation, knee-extensor-mechanism-injuries, osteochondritis-dissecans, leg-pain-child. Sources (search summaries): McMahon SE et al. Management of the painful bipartite patella: systematic review (KSSTA 2016; s00167-014-3498-z — 22 studies narrative; no firm guidance; conserve patella for larger fragments); arthroscopic management systematic review 2021 (PMC8366165 — safe, effective alternative); paediatric series (PMC7797588 — mostly nonoperative; 10% surgery, female competitive athletes); adult series (conservative regimen); Saupe I/II/III; arthroscopic lateral release for type III (PubMed 29456063). Bilaterality, signs, fracture distinction recalled, marked. Calculator: bppcalc. */
registerPage({
id: "bipartite-patella",
title: "Bipartite patella (symptomatic)",
subtitle: "A patellar ossification variant, usually a superolateral fragment (Saupe type III), that becomes painful in adolescent athletes when the synchondrosis is stressed (via search summary). Via search summary: Most respond to non-operative care: rest, stretching, brief immobilisation or bracing, activity moderation, NSAIDs, physiotherapy; About 10% need surgery (mostly female competitive athletes with prolonged symptoms); Options: arthroscopic or open fragment excision, or lateral retinacular release; No firm guidance; patella-conserving treatment for larger fragments; Recalled: Often bilateral and incidental; Tender over the fragment with pain on kneeling and squatting; Distinguish from acute fracture: smooth sclerotic margins, typical location, and same finding on the other knee;",
age: "Adolescents and young adults (athletes; boys more)", specs: ["ortho","paeds"],
keywords: ["bipartite patella","Saupe classification","superolateral patella fragment","adolescent anterior knee pain","patella fracture mimic","synchondrosis patella","kneeling pain","lateral retinacular release","fragment excision patella","incidental X-ray finding knee","bilateral patella variant","sports knee pain teen"],
related: ["patellofemoral-pain","patellar-tendinopathy","sinding-larsen-johansson","osgood-schlatter","knee-pain-adult","discoid-meniscus","patellar-dislocation","knee-extensor-mechanism-injuries","osteochondritis-dissecans","leg-pain-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Localised pain over the upper-outer corner of the kneecap in a sporty teenager, with an X-ray showing a smooth separate fragment (often on both knees), is a symptomatic bipartite patella: rest from aggravating activity, physiotherapy, NSAIDs and a brief period of bracing usually settle it; refer athletes with pain persisting beyond 6 months for arthroscopic excision or release — and treat a sharp-edged fragment after trauma as a fracture.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>Superolateral.</p></div>
<div><h4>Who</h4><p>Teen athletes.</p></div>
<div><h4>X-ray</h4><p>Smooth fragment.</p></div>
<div><h4>Treat</h4><p>Conservative.</p></div>
<div><h4>Surgery</h4><p>~10%.</p></div>
<div><h4>Trauma</h4><p>Think fracture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an incidental bipartite patella on an X-ray after a fall is often mistaken for a fracture — check the other knee and the fragment margins ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in ~2% of people; few symptomatic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unfused accessory ossification centre; vastus lateralis traction stresses synchondrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Excision vs release.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Focal tenderness at fragment, pain with squats/kneeling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Patella fracture, PFPS, SLJ, patellar tendinopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray (AP, skyline); MRI for synchondrosis oedema.</li></ul>
` },

{ id: "staging", title: "Bipartite patella tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="bppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative; surgery if refractory.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} short course.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Competitive female athletes: higher surgery rate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute fall, sharp fragment edges", "Fracture management"],["Pain > 6 months", "Arthroscopic excision/release"],["Large fragment", "Preserve (fixation/release)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pain; quadriceps weakness after excision.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Superolateral patella pain", [F.s("X-ray both knees"), F.a, F.d("Smooth fragment?"), F.b([["Yes", F.e("Conservative care")], ["No", F.e("Treat as fracture")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it fracture", "Over-treatment", "Compare sides"],["Early surgery", "Unneeded", "6 months conservative"],["Missing real fracture", "Harm", "Check margins"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest location?", "Superolateral.")}
${qa("Intern/MO", "Classification?", "Saupe.")}
${qa("Specialist", "Surgery rate?", "About 10%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Painful bipartite patella systematic review (via search summary). <a href="https://link.springer.com/doi/10.1007/s00167-014-3498-z" target="_blank" rel="noopener">KSSTA</a></li>
<li id="ref-2">Arthroscopic management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8366165/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Paediatric bipartite patella (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7797588/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Fracture distinction", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bppcalc"]], "qc")}
` }
]
});
