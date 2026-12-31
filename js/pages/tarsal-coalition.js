/* Tarsal coalition (rigid flatfoot) — NEW (batch N-420, 22 Dec 2026). Related: flat-feet, foot-pain-approach, sprain-adult, gait-variants-child, limping-child, clubfoot-child, oa-adult, fractures-child, jia-child, stress-fractures. Sources (search summaries): Zhou et al. review (PMC4276075 / J Orthop Surg Res 2014 s13018-014-0129-9 — TC age, peroneal spasm, resection size, optimal surgery undetermined); PMC10279521; PMC7047898 (surgical review); Decision-making in young adults (PubMed 37307332); PubMed 31751043; POSNA study guide (fixed deformity); JAAOS 2022; OrthoBullets free PDF; OrthoInfo. Prevalence, bilaterality, inheritance, ossification ages, clinical tests, X-ray signs, CT/MRI, cast duration, interposition materials, resection criteria, arthrodesis recalled, marked. Calculator: tarcalc. */
registerPage({
id: "tarsal-coalition",
title: "Tarsal coalition (rigid flatfoot)",
subtitle: "Reviews (via search summary): calcaneonavicular coalition most common symptomatic type, talocalcaneal second; talocalcaneal coalitions with rigid flatfoot often symptomatic at 12–16 years (some ossified by 6–10); peroneal spasm described as commonest symptom in talocalcaneal coalition with flatfoot in one review, but only ~3% in another — symptoms from fixed structural deformity rather than spasticity; non-surgical treatment effective for most; resection accepted for intractable pain; outcome after talocalcaneal resection depends on coalition size; fat interposition after calcaneonavicular excision; talocalcaneal failure 0–20% depending on facet involvement, valgus and posterior facet degeneration; optimum surgery for talocalcaneal coalition with flatfoot not determined. Recalled: ~1–2% of population (probably more), bilateral ~50%; autosomal dominant tendency; fibrous → cartilaginous → bony fusion with ossification causing symptoms in early adolescence (CN 8–12 years, TC 12–16); recurrent ankle sprains, activity-related midfoot/sinus tarsi pain, stiff flatfoot that does not form an arch on tiptoe or great toe extension (Jack test negative), reduced subtalar inversion; imaging — oblique foot X-ray (\"anteater nose\" sign CN), lateral X-ray C-sign and talar beak (TC), CT both feet (assess size and other coalitions), MRI for fibrous coalitions; conservative — activity modification, orthoses, NSAIDs, below-knee walking cast 4–6 weeks; surgery — resection with interposition (EDB muscle or fat for CN; fat for TC) if < ~50% posterior facet and no degenerative change; otherwise realignment/osteotomy or triple/subtalar arthrodesis.",
age: "Children and adolescents (8–16 years)", specs: ["ortho","paeds"],
keywords: ["tarsal coalition","rigid flat foot","peroneal spastic flatfoot","calcaneonavicular coalition","talocalcaneal coalition","recurrent ankle sprains teenager","stiff flat foot child","anteater nose sign"],
related: ["flat-feet","foot-pain-approach","sprain-adult","gait-variants-child","limping-child","clubfoot-child","oa-adult","fractures-child","jia-child","stress-fractures"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A pre-teen or teenager with recurrent ankle sprains, activity-related midfoot pain and a stiff flat foot that does not form an arch when standing on tiptoe has tarsal coalition until proven otherwise; get oblique and lateral foot X-rays and a CT of both feet, start with activity modification, orthoses, NSAIDs and a 4–6-week walking cast, and refer persistent pain for coalition resection with interposition (or fusion if the joint is already degenerate).${r(1,2)}</p>
<div class="glance">
<div><h4>Foot</h4><p>Rigid flat.</p></div>
<div><h4>Age</h4><p>8–16 y.</p></div>
<div><h4>Commonest</h4><p>Calcaneonavicular.</p></div>
<div><h4>Image</h4><p>Oblique X-ray, CT.</p></div>
<div><h4>First</h4><p>Cast 4–6 wk.</p></div>
<div><h4>Surgery</h4><p>Resection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, teenagers with recurrent ankle sprains or painful stiff flat feet should have oblique foot X-rays at district hospital and orthopaedic review at JDWNRH; CT confirms; a below-knee walking cast and ${dr("ibuprofen")} can be tried first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 1–2% of people; bilateral in about half (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of mesenchymal segmentation produces a fibrous, cartilaginous or bony bridge between tarsal bones; as it ossifies, subtalar/midtarsal motion is lost, stressing adjacent joints and causing pain and valgus.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frequency of peroneal spasm; best procedure for large talocalcaneal coalitions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Activity-related pain, sinus tarsi tenderness.</li><li>Rigid flatfoot: arch fails to reform on tiptoe; restricted subtalar movement.</li><li>Recurrent sprains; peroneal tightness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Flexible flatfoot", "Arch forms on tiptoe, painless"],["JIA of subtalar joint", "Swelling, morning stiffness, raised ESR"],["Osteoid osteoma", "Night pain relieved by NSAID"],["Accessory navicular", "Medial bump tender"],["Neuromuscular flatfoot", "Neurological signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray: oblique (CN "anteater nose"), lateral (C-sign, talar beak), axial heel.</li><li>CT both feet (size, facet involvement).</li><li>MRI for fibrous/cartilaginous coalitions.</li></ul>
` },

{ id: "staging", title: "Tarsal coalition tool", html: `
<p>Enter age and facet involvement: the tool suggests management.</p>
<div class="calc" data-calc="tarcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activity modification, orthoses, ${dr("ibuprofen")}.${r(1,2)}</li><li>Below-knee walking cast 4–6 weeks.</li><li>Persistent pain: resection with interposition (fat/EDB).</li><li>Large TC (&gt; ~50% facet), severe valgus or arthritis: realignment or arthrodesis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short NSAID courses only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: recurrent sprains — look for coalition.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pain recurs after cast", "CT, surgical referral"],["Bilateral coalitions", "Treat symptomatic side; image both"],["Arthritis already present", "Arthrodesis rather than resection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent sprains, adjacent-joint arthritis, recurrence after resection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after cast; post-operative physiotherapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Teen with painful stiff flat foot", [F.s("Oblique/lateral X-ray, CT"), F.a, F.d("Pain settles with cast/orthoses?"), F.b([["Yes", F.e("Observe")], ["No", F.e("Resection ± realignment/fusion")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling recurrent sprains as simple sprains", "Missed coalition", "Check subtalar motion"],["AP X-ray only", "Coalition missed", "Oblique view, CT"],["Imaging one foot only", "Bilateral missed", "CT both feet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical foot shape?", "Rigid flatfoot.")}
${qa("Intern/MO", "Commonest coalition?", "Calcaneonavicular.")}
${qa("Specialist", "Imaging of choice?", "CT of both feet.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Zhou B et al. Talocalcaneal coalition review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4276075" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Decision-making in tarsal coalition (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37307332/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, ages, spasm, resection outcomes", "<span class='warn'>Search summary</span>", "Reviews"],["X-ray signs, cast duration, resection criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tarcalc"]], "qc")}
` }
]
});
