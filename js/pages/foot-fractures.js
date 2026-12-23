/* Foot fractures: metatarsal, Lisfranc and calcaneal — NEW (batch N-212, 22 Dec 2026). Related: ankle-fractures, stress-fractures, fracture-adult, compartment-adult, spinal-injury-adult, diabeticfoot-adult, metatarsalgia, plantar-fasciitis, fractures-child, cast-splint-care. Sources (search summaries): Fifth metatarsal fracture reviews (EFORT Open Rev PMC8788151; StatPearls NBK544369 and point-of-care 41376; PubMed 35073515; Physiotutors; Patient Saf Surg s13037-022-00348-3 table; Frontline foot and ankle metatarsal chapter; PMC5155254): zone 1 tuberosity (pseudo-Jones), zone 2 metaphyseal–diaphyseal (Jones), zone 3 proximal shaft; inconsistent terminology; operative for zone 1 &gt; 3 mm displacement; pooled zone 1 union 93.2% conservative vs 95.1% surgical; zone 2 watershed with high nonunion; non-displaced zone 2: 6–8 weeks NWB short-leg cast; zone 2/3 controversial, individualise; surgery for athletes; detect Lisfranc injuries, zone 2 and displaced 1st MT fractures; 2nd–4th MT fractures suggest Lisfranc ligament injury. Ottawa foot rules, Lisfranc imaging, calcaneal fractures, toe fractures recalled, marked. Calculator: footcalc. */
registerPage({
id: "foot-fractures",
title: "Foot fractures: metatarsal, Lisfranc and calcaneal",
subtitle: "Foot fractures are common after inversion injuries, falls from height, crush injuries and repetitive stress. The Ottawa foot rules decide on X-ray: pain in the midfoot zone plus bone tenderness at the base of the 5th metatarsal or the navicular, or inability to bear weight for 4 steps. Fifth metatarsal base fractures: Zone 1, tuberosity avulsion (\"pseudo-Jones\"): symptomatic treatment in a boot or supportive shoe, weight bearing as tolerated; union over 90% with or without surgery. Consider fixation if displaced > 3 mm; Zone 2, metaphyseal–diaphyseal junction (Jones fracture): vascular watershed with high nonunion risk. Non-weight-bearing cast for 6–8 weeks, or early screw fixation in athletes; Zone 3, proximal shaft stress fracture: similar approach to zone 2; Other metatarsal shaft fractures are usually managed in a stiff-soled shoe or boot; displaced first metatarsal fractures and multiple fractures may need fixation. Lisfranc (tarsometatarsal) injuries are frequently missed. Suspect them with midfoot pain, plantar ecchymosis, or fractures at the base of the 2nd–4th metatarsals. Take weight-bearing X-rays (diastasis between 1st and 2nd metatarsals) and CT. Unstable injuries need fixation. Calcaneal fractures follow axial load (falls from height): look for associated lumbar spine fractures and bilateral injuries, assess Böhler's angle and get CT, and watch for compartment syndrome and soft-tissue blistering. Treat with elevation, delayed fixation for displaced intra-articular fractures in selected patients, or non-operative care. Toe fractures: buddy strapping. Diabetic neuropathic feet: suspect Charcot.",
age: "Adults (all ages)", specs: ["ortho","emerg"],
keywords: ["foot fracture","fifth metatarsal fracture","Jones fracture","pseudo-Jones avulsion","Lisfranc injury","tarsometatarsal","calcaneal fracture","Bohler angle","Ottawa foot rules","metatarsal stress fracture","toe fracture buddy strapping","midfoot sprain"],
related: ["ankle-fractures","stress-fractures","fracture-adult","compartment-adult","spinal-injury-adult","diabeticfoot-adult","metatarsalgia","fractures-child","cast-splint-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">5th MT: zone 1 avulsion heals &gt; 90% either way (fix if &gt; 3 mm displaced); zone 2 Jones — watershed, NWB cast 6–8 weeks or fixation in athletes;${r(1,2)} 2nd–4th MT base fractures → suspect Lisfranc.${r(1)}</p>
<div class="glance">
<div><h4>X-ray?</h4><p>Ottawa rules.</p></div>
<div><h4>Zone 1</h4><p>Boot, WBAT.</p></div>
<div><h4>Zone 2</h4><p>NWB cast.</p></div>
<div><h4>Lisfranc</h4><p>Weight-bearing film.</p></div>
<div><h4>Calcaneus</h4><p>Check spine.</p></div>
<div><h4>Toes</h4><p>Buddy strap.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Falls from trees, roofs and cliffs cause calcaneal fractures — always examine the lumbar spine; Lisfranc injuries are easily missed without weight-bearing views ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to a fifth of Lisfranc injuries are missed initially ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inversion avulsion by peroneus brevis/lateral band at 5th MT; axial load fractures calcaneus; twisting/crush disrupts Lisfranc ligament.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Zone 2/3 operative vs non-operative.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lateral foot pain after inversion; midfoot swelling, plantar bruising (Lisfranc); heel pain/widening after fall.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ankle sprain/fracture, stress fracture, Charcot foot, tendon injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray AP/oblique/lateral; weight-bearing views for Lisfranc.</li><li>CT for calcaneal and Lisfranc injuries; spine imaging after falls.</li></ul>
` },

{ id: "staging", title: "Foot tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="footcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Zone 1: boot/shoe, weight bear as tolerated.${r(1)}</li><li>Zone 2/3: NWB cast 6–8 weeks or fixation (athletes).${r(1,2)}</li><li>Lisfranc unstable: ORIF/fusion.</li><li>Calcaneal: elevate, ice, CT, delayed fixation if indicated.</li><li>VTE assessment if immobilised.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("enoxaparin")} (if indicated in cast).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetic neuropathy: Charcot — offload.</li><li>Athletes: early fixation of Jones fractures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Midfoot pain, normal non-weight-bearing X-ray", "Weight-bearing views/CT for Lisfranc"],["Fall from roof, heel pain", "Calcaneal CT + spine imaging"],["Jones fracture in footballer", "Consider screw fixation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Nonunion (zone 2), post-traumatic arthritis, compartment syndrome, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray at 6 weeks for zone 2; graduated return.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Foot injury", [F.s("Ottawa foot rules"), F.a, F.d("Fracture?"), F.b([["5th MT", F.e("Zone-based care")], ["Midfoot/heel", F.e("Lisfranc/calcaneal CT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating Jones like avulsion", "Nonunion", "Identify zone"],["Missing Lisfranc", "Arthritis, collapse", "Weight-bearing film"],["Missing spine fracture with calcaneus", "Paralysis risk", "Image spine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Zone 2 5th MT fracture name?", "Jones fracture.")}
${qa("Intern/MO", "Clue to Lisfranc injury?", "Plantar bruising, 2nd MT base fracture.")}
${qa("Specialist", "Zone 1 operative threshold?", "Displacement &gt; 3 mm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fifth metatarsal fractures review (EFORT, PMC8788151) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8788151" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls. Fifth metatarsal fractures (NBK544369) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK544369/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["5th MT zones, union rates, Lisfranc clue", "<span class='warn'>Search summary</span>", "Reviews"],["Ottawa rules, calcaneal, Lisfranc imaging", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "footcalc"]], "qc")}
` }
]
});
