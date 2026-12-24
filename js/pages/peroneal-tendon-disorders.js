/* Peroneal tendon disorders (tendinopathy, tears, subluxation) — NEW (batch N-343, 22 Dec 2026). Related: sprain-adult, ankle-fractures, foot-pain-approach, sinus-tarsi-syndrome, posterior-ankle-impingement, achilles-tendinopathy, posterior-tibial-tendon-dysfunction, foot-fractures, stress-fractures, calcaneal-apophysitis. Sources (search summaries): Heckman DS et al. Tendon disorders of the foot and ankle part 1: peroneal tendon disorders (Am J Sports Med 2009; PubMed 19251687 — case series/expert opinion; 60% diagnosed at presentation); PMC8697126 (tears: diagnosis and operative treatment; brevis vs longus swelling sites); StatPearls NBK544354 (tendonitis, subluxation, tears; inversion link; retinacular attenuation); PubMed 34160639; PMC9342706, PMC11558277 (subluxation conservative or surgical; SPR repair, groove deepening, grafts, bone block, rerouting); MRI false-positive case. Signs, cavovarus, dynamic US, conservative regimen recalled, marked. Calculator: peronealcalc. */
registerPage({
id: "peroneal-tendon-disorders",
title: "Peroneal tendon disorders (tendinopathy, tears, subluxation)",
subtitle: "Lateral ankle pain behind the fibula from peroneal tendinopathy, split tears (brevis more than longus) or subluxation through a torn superior peroneal retinaculum; often follows inversion sprains and is frequently missed (only about 60% diagnosed at first presentation) (via search summary). Via search summary: MRI is the main imaging, but it can over- or under-call tears; Swelling at or just above the malleolus suggests a brevis tear; at the peroneal tubercle, a longus tear; Subluxation: conservative care or surgery (retinaculum repair, groove deepening); Evidence is mainly case series; Recalled: Resisted eversion causes pain; Snapping with circumduction (subluxation); Cavovarus foot is a risk factor; Ultrasound can show dynamic subluxation; Conservative care: boot or brace, physiotherapy, lateral wedge; Surgery for tears, recurrent subluxation or cavovarus;",
age: "Adolescents and adults; athletes; after ankle sprain", specs: ["ortho","rehab"],
keywords: ["peroneal tendon tear","peroneal tendinopathy","peroneus brevis split tear","peroneal subluxation","superior peroneal retinaculum","lateral ankle pain behind fibula","snapping ankle","chronic ankle sprain pain","resisted eversion pain","cavovarus foot","dynamic ultrasound ankle","groove deepening surgery"],
related: ["sprain-adult","ankle-fractures","foot-pain-approach","sinus-tarsi-syndrome","posterior-ankle-impingement","achilles-tendinopathy","posterior-tibial-tendon-dysfunction","foot-fractures","stress-fractures","calcaneal-apophysitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain and swelling behind the outer ankle bone that persists after an ankle sprain — worse with resisted eversion, or with a snapping sensation — suggests a peroneal tendon disorder: examine the tendons specifically (often missed), use dynamic ultrasound or MRI, treat tendinopathy with a brace and eversion strengthening, immobilise acute subluxation, and refer tears, recurrent subluxation or a high-arched foot to foot and ankle surgery.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Behind fibula.</p></div>
<div><h4>After</h4><p>Ankle sprain.</p></div>
<div><h4>Test</h4><p>Resisted eversion.</p></div>
<div><h4>Image</h4><p>Dynamic US/MRI.</p></div>
<div><h4>Snapping</h4><p>Subluxation.</p></div>
<div><h4>Refer</h4><p>Tears, cavovarus.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ankle sprains on uneven mountain paths are common — re-examine the peroneal tendons in anyone not recovering by 6 weeks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-diagnosed cause of chronic lateral ankle pain (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tendons compressed against fibular groove; retinacular injury permits subluxation; brevis splits over fibula edge.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best surgical technique.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Retromalleolar pain/swelling, snapping, weakness, instability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ATFL instability, sinus tarsi syndrome, fifth metatarsal fracture, lateral process talus fracture, os peroneum syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray (fleck sign = SPR avulsion); ultrasound (dynamic); MRI.</li></ul>
` },

{ id: "staging", title: "Peroneal tool", html: `
<p>Enter details: the tool suggests a pathway.</p>
<div class="calc" data-calc="peronealcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Brace/boot + rehab; surgery when indicated.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short ${dr("ibuprofen")}; avoid steroid injection into tendon.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: early surgery for acute subluxation often preferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fleck fracture on lateral fibula", "SPR avulsion — surgical opinion"],["High arch, recurrent sprains", "Cavovarus — orthopaedics"],["MRI split tear, minimal symptoms", "Treat clinically"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic instability, rupture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lateral retromalleolar pain", [F.s("Resisted eversion; snapping?"), F.a, F.d("Tear/subluxation?"), F.b([["No", F.e("Tendinopathy — brace, rehab")], ["Yes", F.e("Foot and ankle surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it simple sprain", "Missed tear", "Examine tendons"],["Static imaging only", "Missed subluxation", "Dynamic US"],["Ignoring cavovarus", "Recurrence", "Look at foot"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tendon usually split?", "Peroneus brevis.")}
${qa("Intern/MO", "Test?", "Resisted eversion.")}
${qa("Specialist", "Fleck sign means?", "SPR avulsion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Peroneal tendon disorders review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19251687/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Peroneal tears diagnosis and surgery (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8697126/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls peroneal tendon (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK544354/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, surgery", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, rehab", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "peronealcalc"]], "qc")}
` }
]
});
