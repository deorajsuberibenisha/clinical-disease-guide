/* Forearm shaft fractures in adults (including Monteggia and Galeazzi) — NEW (batch N-212, 22 Dec 2026). Related: wrist-fractures, elbow-injuries, fractures-child, compartment-adult, fracture-adult, hand-injuries, radial-peroneal-nerve-palsy, tibial-shaft-fracture, fracture-nonunion, cast-splint-care. Sources (search summaries): OTA core curriculum forearm fractures (ota.org PDF); AMBOSS forearm fractures; StatPearls forearm fractures (PubMed 34662094; NBK574580; NBK557681) and radius/ulnar shaft fractures; PubMed 25934198 complications; Am J Orthop 2013 both-bone with DRUJ; Frontline hand ulnar/radial shaft chapter: common in adults after high-energy trauma, often open; non-operative treatment rarely indicated in adults; operative fixation for both-bone fractures; examine neurovascular status and compartments; X-ray elbow, forearm, wrist for Monteggia, Galeazzi, Essex-Lopresti; DRUJ injury easy to miss; Monteggia — urgent ulnar ORIF, open reduction of radial head if irreducible; Galeazzi — radius ORIF then re-examine DRUJ; Essex-Lopresti — fixation or radial head arthroplasty, avoid excision; separate exposures, volar Henry approach, bridge plating for comminution. PIN injury, nightstick bracing, complications recalled, marked. Calculator: forecalc. */
registerPage({
id: "forearm-fractures-adult",
title: "Forearm shaft fractures in adults (including Monteggia and Galeazzi)",
subtitle: "Adult forearm shaft fractures (radius, ulna or both bones) usually follow high-energy trauma or falls, and are often open. The forearm behaves like a ring: a single displaced shaft fracture often has an associated joint injury. Patterns: Monteggia: proximal ulna fracture with radial head dislocation; Galeazzi: distal-third radial shaft fracture with distal radioulnar joint (DRUJ) disruption; Essex-Lopresti: radial head fracture with interosseous membrane and DRUJ injury; Isolated ulnar shaft \"nightstick\" fracture: from a direct blow; Always X-ray the elbow and wrist, and examine neurovascular status (posterior interosseous nerve in Monteggia) and compartments. Management: unlike in children, non-operative treatment of displaced adult forearm fractures is rarely appropriate. Most need open reduction and internal fixation with compression plates to restore length, rotation and the radial bow. In Monteggia, fix the ulna and the radial head usually reduces. In Galeazzi, fix the radius, then test the DRUJ and stabilise it if unstable. Avoid radial head excision in Essex-Lopresti. Isolated minimally displaced nightstick fractures can be braced. Open fractures need antibiotics within 1 hour and debridement. Complications include compartment syndrome, nonunion, synostosis, loss of rotation and refracture after plate removal.",
age: "Adults", specs: ["ortho","emerg"],
keywords: ["forearm fracture adult","both bone forearm fracture","Monteggia fracture","Galeazzi fracture","DRUJ injury","Essex-Lopresti","nightstick fracture","radius ulna shaft fracture","ORIF forearm","posterior interosseous nerve","radial head dislocation","forearm compartment syndrome"],
related: ["wrist-fractures","elbow-injuries","fractures-child","compartment-adult","fracture-adult","hand-injuries","radial-peroneal-nerve-palsy","tibial-shaft-fracture","fracture-nonunion","cast-splint-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adult displaced forearm fractures → ORIF; always image elbow and wrist for Monteggia/Galeazzi/Essex-Lopresti; DRUJ injury easy to miss;${r(1,2)} avoid radial head excision in Essex-Lopresti.${r(1)}</p>
<div class="glance">
<div><h4>Rule</h4><p>Image joints above/below.</p></div>
<div><h4>Monteggia</h4><p>Ulna + radial head.</p></div>
<div><h4>Galeazzi</h4><p>Radius + DRUJ.</p></div>
<div><h4>Treat</h4><p>Plates.</p></div>
<div><h4>Watch</h4><p>Compartments.</p></div>
<div><h4>Nightstick</h4><p>Brace if minimal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Adult forearm fractures generally need plating at a referral hospital — splint in an above-elbow backslab, check compartments, give antibiotics if open, and refer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Restoring radial bow preserves rotation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Radius and ulna linked by interosseous membrane and proximal/distal radioulnar joints — ring concept.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of isolated ulnar fractures.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Deformity, swelling, pain; wrist or elbow pain indicating joint injury; finger extension weakness (PIN).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Distal radius fracture, elbow fracture-dislocation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray forearm with elbow and wrist (true laterals).</li><li>CT if articular involvement.</li></ul>
` },

{ id: "staging", title: "Forearm tool", html: `
<p>Tick findings: the tool classifies pattern and plan.</p>
<div class="calc" data-calc="forecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Splint, elevate, analgesia, neurovascular checks.</li><li>ORIF with compression plates for displaced fractures.${r(1,2)}</li><li>Monteggia: ulna fixation; Galeazzi: radius fixation + DRUJ assessment.${r(1)}</li><li>Open: antibiotics, debridement.</li><li>Early active motion after stable fixation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("morphine")}; ${dr("cefazolin")} (open); ${dr("td_vaccine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: most managed closed (see fractures-child).</li><li>Older adults: osteoporotic distal fractures more common than shaft.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulnar fracture, elbow pain", "Radiocapitellar line — Monteggia?"],["Radius shaft fracture, wrist pain", "Galeazzi — DRUJ"],["Increasing pain after splint", "Compartment syndrome — release"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Compartment syndrome, nonunion, synostosis, loss of rotation, nerve injury, refracture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray at 2 and 6 weeks; physio for rotation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Forearm fracture", [F.s("Image elbow + wrist"), F.a, F.d("Displaced / joint injury?"), F.b([["Yes", F.e("ORIF ± DRUJ/radial head")], ["No (isolated ulna)", F.e("Brace")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not imaging elbow", "Missed Monteggia", "Joints above/below"],["Casting displaced adult fracture", "Malunion", "ORIF"],["Excising radial head in Essex-Lopresti", "Radial migration", "Fix/replace"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Monteggia?", "Ulna fracture + radial head dislocation.")}
${qa("Intern/MO", "Galeazzi?", "Distal radius shaft fracture + DRUJ injury.")}
${qa("Specialist", "Nerve at risk in Monteggia?", "Posterior interosseous nerve.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">OTA core curriculum. Forearm fractures (via search summary). <a href="https://ota.org/sites/files/2021-06/UE%2010%20Forearm%20Fractures.pdf" target="_blank" rel="noopener">OTA</a></li>
<li id="ref-2">StatPearls. Forearm fractures (NBK574580) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK574580" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ORIF indication, joint injuries, Monteggia/Galeazzi sequence", "<span class='warn'>Search summary</span>", "OTA/StatPearls"],["PIN, nightstick bracing, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "forecalc"]], "qc")}
` }
]
});
