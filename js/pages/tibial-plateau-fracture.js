/* Tibial plateau fractures — NEW (batch N-212, 22 Dec 2026). Related: knee-ligament-injuries, knee-pain-adult, compartment-adult, tibial-shaft-fracture, fracture-adult, osteoporosis-adult, knee-extensor-mechanism-injuries, oa-adult, vte-prophylaxis, fracture-rehab. Sources (search summaries): Tibial plateau fracture reviews (Musculoskelet Surg s12306-017-0514-8; PMC10076678; StatPearls NBK470593 and article 30177; PMC3549155; PMC5367528; Front Surg 2023 fsurg.2023.1138274; Radiopaedia Schatzker): Schatzker 1979 six types from AP radiographs, 94 patients mostly non-operative; Schatzker and AO/OTA most used (reliability studies conflict); CT-based Kfuri modification; CT report should state depression; plain-film sensitivity ~85%; three-column concept, zero-column for pure depression; most need orthopaedic consultation and operative management; respecting soft tissue envelope main priority; type IV high neurovascular risk; pulseless limb is emergency; goals stability, mechanical axis, smooth articular surface. Staged ex-fix, compartment syndrome, ABPI, meniscal injuries, brace recalled, marked. Calculator: plateaucalc. */
registerPage({
id: "tibial-plateau-fracture",
title: "Tibial plateau fractures",
subtitle: "Tibial plateau fractures are intra-articular fractures of the proximal tibia. They result from high-energy trauma in younger adults (road crashes, falls) and from low-energy falls in older osteoporotic adults, typically a valgus force producing lateral plateau fractures. Schatzker classification: I: lateral split; II: split-depression (commonest); III: pure depression; IV: medial plateau, high risk of vascular injury and knee dislocation; V: bicondylar; VI: with metaphyseal–diaphyseal dissociation; The AO/OTA classification and three-column CT concept guide surgery. X-ray sensitivity is only about 85%, so get CT for any suspected or confirmed fracture and to measure depression. Assess soft tissues, compartments and the neurovascular state (popliteal artery, common peroneal nerve), and check ABPI in high-energy medial or bicondylar injuries. Management: minimally displaced, stable fractures can be treated non-operatively in a hinged brace with protected weight bearing. Most displaced fractures (articular step or depression, instability, malalignment) need ORIF. High-energy fractures with poor soft tissues need staged management: spanning external fixator, then definitive fixation when the swelling settles (\"wrinkle sign\"). Associated meniscal and ligament injuries are common. Complications: compartment syndrome, infection, post-traumatic arthritis, stiffness and malalignment.",
age: "Adults", specs: ["ortho","emerg"],
keywords: ["tibial plateau fracture","Schatzker classification","split depression fracture","bicondylar plateau fracture","knee fracture","lateral plateau","CT knee fracture","spanning external fixator","staged ORIF","popliteal artery injury","lipohaemarthrosis","post-traumatic knee arthritis"],
related: ["knee-ligament-injuries","knee-pain-adult","compartment-adult","tibial-shaft-fracture","fracture-adult","osteoporosis-adult","knee-extensor-mechanism-injuries","oa-adult","fracture-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Plain X-ray misses ~15% — CT for planning; type IV medial = high neurovascular risk; soft-tissue envelope is the priority;${r(1,2)} staged ex-fix then ORIF for high-energy injuries.</p>
<div class="glance">
<div><h4>Commonest</h4><p>Schatzker II.</p></div>
<div><h4>Image</h4><p>CT.</p></div>
<div><h4>Danger</h4><p>Type IV, V–VI.</p></div>
<div><h4>Check</h4><p>Pulses, compartments.</p></div>
<div><h4>Fix</h4><p>ORIF/staged.</p></div>
<div><h4>Minor</h4><p>Hinged brace.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older people slipping on icy or wet slopes sustain lateral plateau fractures — consider CT when X-ray shows lipohaemarthrosis without visible fracture; refer for fixation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Restoring alignment and joint surface reduces arthritis risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Femoral condyle driven into plateau by valgus/varus and axial load.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification reliability; step-off tolerance.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Knee pain, haemarthrosis, inability to bear weight, varus/valgus instability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ligament/meniscal injury, distal femur fracture, knee dislocation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray AP/lateral; CT for all operative candidates.${r(2)}</li><li>ABPI/CT angiography for medial/bicondylar or abnormal pulses; MRI for soft tissue.</li></ul>
` },

{ id: "staging", title: "Plateau tool", html: `
<p>Enter findings: the tool suggests plan.</p>
<div class="calc" data-calc="plateaucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Elevate, splint, analgesia, compartment monitoring.</li><li>Non-displaced stable: hinged brace, toe-touch weight bearing 6–12 weeks.</li><li>Displaced: ORIF; staged ex-fix for poor soft tissues.${r(1)}</li><li>Early knee motion after fixation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("morphine")}; ${dr("enoxaparin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older osteoporotic: bone graft/substitute, sometimes primary arthroplasty.</li><li>Polytrauma: damage control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Medial plateau fracture, weak pulse", "CT angiography, vascular"],["Blistered swollen knee", "Spanning ex-fix, delay ORIF"],["Lipohaemarthrosis, no visible fracture", "CT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Compartment syndrome, infection, arthritis, stiffness, peroneal nerve injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physio; X-ray to union; long-term arthritis risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Knee injury, plateau fracture", [F.s("CT, neurovascular, compartments"), F.a, F.d("Displaced / unstable?"), F.b([["Yes", F.e("ORIF (staged if soft tissues poor)")], ["No", F.e("Hinged brace, protected WB")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on X-ray alone", "Missed depression", "CT"],["Early ORIF through swollen skin", "Wound breakdown", "Stage"],["Missing vascular injury in type IV", "Limb loss", "ABPI/CTA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest Schatzker type?", "II (split-depression).")}
${qa("Intern/MO", "Clue on X-ray?", "Lipohaemarthrosis.")}
${qa("Specialist", "Highest neurovascular risk type?", "IV (medial).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Tibial plateau fractures (NBK470593) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK470593/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Tibial plateau fracture classification review (PMC10076678) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10076678" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, CT, X-ray sensitivity, soft tissue priority, type IV risk", "<span class='warn'>Search summary</span>", "Reviews"],["Staged ex-fix, brace protocol", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "plateaucalc"]], "qc")}
` }
]
});
