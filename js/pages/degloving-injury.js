/* Degloving injury and Morel-Lavallée lesion — NEW (batch N-385, 22 Dec 2026). Related: wounds, trauma-adult, crush-syndrome, compartment-adult, hand-injuries, burns-adult, tetanus-adult, ssti-adult, pelvic-fractures, wound-dehiscence. Sources (search summaries): StatPearls Morel-Lavallée lesion (NBK557707 — compression < 50 mL, operative above); Morel-Lavallée review and update (pubmed 37526135); Orthopaedic Surgery 2023 (no guidelines); surgical management of MLL (PMC4364262 — cultures positive 46%, early debridement); SA Orthop J review; PMC3892006. Open degloving assessment, flap defatting/grafting, NPWT, ring avulsion, chronic pseudocapsule recalled, marked. Calculator: degcalc. */
registerPage({
id: "degloving-injury",
title: "Degloving injury and Morel-Lavallée lesion",
subtitle: "Reviews (via search summary): closed degloving (Morel-Lavallée lesion) — shearing separates skin and subcutaneous fat from fascia, typically over the greater trochanter/thigh/pelvis, with fluid collection; no formal treatment guidelines; management by size, severity and associated injuries — compression, needle aspiration, sclerodesis (e.g. doxycycline), surgical irrigation and debridement; small minimally symptomatic lesions (< 50 mL) compression ± serial aspiration, larger operative; cultures positive in 46% of closed lesions near fractures — debride early, before or at fracture fixation; expanding collection threatens skin; CT/ultrasound acutely, MRI best for extent and chronicity. Recalled: open degloving — skin avulsed as a flap (road traffic, machinery, ring avulsion), assess flap viability (colour, capillary refill, dermal bleeding; often non-viable especially distally based), debride non-viable skin, defat and reapply as full-thickness graft or split skin graft, negative pressure wound therapy; associated fractures, compartment syndrome, vascular injury; tetanus, antibiotics; ring avulsion (Urbaniak classification) — hand surgery; chronic Morel-Lavallée — pseudocapsule, recurrence;",
age: "All ages (often young adults in road traffic crashes)", specs: ["surg","ortho","emerg"],
keywords: ["degloving injury","Morel-Lavallee lesion","closed degloving","skin avulsion","ring avulsion","flap avulsion leg","internal degloving","post-traumatic seroma thigh","wheel injury","scalp avulsion"],
related: ["wounds","trauma-adult","crush-syndrome","compartment-adult","hand-injuries","burns-adult","tetanus-adult","ssti-adult","pelvic-fractures","wound-dehiscence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Degloving is skin and fat torn away from the deeper tissues — either open (a flap of skin peeled off by a wheel, machine or ring) or closed (a Morel-Lavallée lesion: a fluid-filled space under intact skin, usually over the hip or thigh after a crush or fall); open flaps are often less viable than they look and need surgical debridement and grafting, while closed lesions are treated by size — compression for small ones, drainage or surgery for large, infected or expanding ones — always checking for fractures and compartment syndrome.${r(1,2)}</p>
<div class="glance">
<div><h4>Open</h4><p>Skin flap torn off.</p></div>
<div><h4>Closed</h4><p>Morel-Lavallée.</p></div>
<div><h4>Site</h4><p>Hip, thigh, pelvis.</p></div>
<div><h4>Small closed</h4><p>Compression.</p></div>
<div><h4>Large</h4><p>Drain/debride.</p></div>
<div><h4>Flap</h4><p>Often non-viable.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, degloving injuries follow road crashes on mountain roads, farm machinery (power tillers) and rings caught on vehicles; clean, cover with moist dressing, give tetanus and antibiotics, and refer to surgeons at JDWNRH or regional referral hospitals for debridement and grafting ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Closed lesions are often missed initially in polytrauma (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shear force tears perforating vessels between fascia and subcutaneous tissue, causing a cavity filled with blood, lymph and fat; skin loses blood supply.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Aspiration vs surgery for medium-sized lesions; sclerodesis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Open: avulsed flap, exposed fat/fascia.</li><li>Closed: soft fluctuant swelling, skin hypermobility, numbness, bruising over hip/thigh days after injury.</li><li>Associated pelvic/acetabular fractures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Haematoma, abscess, soft-tissue tumour (chronic lesion), necrotising infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound/CT acutely; MRI for extent.</li><li>X-rays for fractures; CK; culture of fluid.</li></ul>
` },

{ id: "staging", title: "Degloving tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="degcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Open: irrigation, debridement of non-viable skin, defat and reapply as graft or split skin graft; NPWT.${r(1,2)}</li><li>Closed small (< 50 mL): compression ± serial aspiration.</li><li>Closed large/infected/recurrent: surgical drainage, debridement, drains, sclerodesis.</li><li>Debride before or at fracture fixation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")} or ${dr("coamoxiclav")}; ${dr("tetanus_ig")}; analgesia (${dr("morphine")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Ring avulsion: hand surgery (revascularisation/amputation).</li><li>Children: skin flaps survive better.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Thigh flap after wheel ran over leg", "Theatre — assess viability"],["Fluctuant hip swelling 1 week after fall", "Ultrasound — Morel-Lavallée"],["Recurrent fluid after aspiration ×3", "Surgery/sclerodesis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skin necrosis, infection, recurrence, pseudocapsule, contour deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wound review; ultrasound for recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Degloving", [F.s("Open or closed?"), F.a, F.d("Open flap?"), F.b([["Yes", F.e("Debride, graft")], ["No", F.e("Size → compression or drainage")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Suturing flap back under tension", "Necrosis", "Assess viability"],["Missing closed lesion", "Infection", "Check skin over trochanter"],["Fixing fracture through infected collection", "Deep infection", "Debride first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Morel-Lavallée lesion site?", "Over the greater trochanter/thigh.")}
${qa("Intern/MO", "Small lesion treatment?", "Compression ± aspiration.")}
${qa("Specialist", "Culture positivity in closed lesions near fractures?", "About half.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Morel-Lavallée lesion (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557707/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Surgical management of Morel-Lavallée lesion (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4364262/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Closed lesion management", "<span class='warn'>Search summary</span>", "Reviews"],["Open degloving care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "degcalc"]], "qc")}
` }
]
});
