/* Femoral shaft fractures (adults and children) — NEW (batch N-211, 22 Dec 2026). Related: trauma-adult, fat-embolism-syndrome, compartment-adult, major-haemorrhage, fractures-child, child-abuse, hipfx-adult, bone-metastases, vte-prophylaxis, fracture-adult. Sources (search summaries): Paediatric femoral shaft fracture reviews and references (Indian J Orthop s43465-020-00281-6; PMC9532282; HSS femur fractures in children; PubMed 15469229 and 19880682; Orthobullets paediatric femoral shaft; J Musculoskelet Surg Res 2023; PMC4960060): Pavlik harness &lt; 6 months, early spica 6 months–6 years, ESIN and submuscular plating 6–12 years (other sources ESIN from 3 years; spica 0–5, flexible nails 5–11 years &lt; 49 kg); consider child abuse in young children. Adult blood loss, early nailing within 24 h, fat embolism, traction splint, nerve blocks, atypical femoral fracture, open fracture antibiotics recalled, marked. Calculator: femcalc. */
registerPage({
id: "femoral-shaft-fracture",
title: "Femoral shaft fractures (adults and children)",
subtitle: "Femoral shaft fractures in adults usually result from high-energy trauma (road crashes, falls). Blood loss is 1–1.5 L or more, and there are often other injuries, including ipsilateral femoral neck fracture (look for it on imaging) and knee ligament injury. Low-energy fractures suggest pathology (metastasis), or an atypical femoral fracture with long-term bisphosphonates (lateral cortical beaking with prodromal thigh pain). Initial care: ATLS, analgesia (femoral nerve or fascia iliaca block), traction splint (Thomas or Kendrick) for an isolated closed fracture, and IV fluids or blood. Treat open fractures with antibiotics within 1 hour and tetanus prophylaxis, and check distal pulses. Definitive treatment is early reamed intramedullary nailing (ideally within 24 hours) in stable patients, which reduces pulmonary complications, fat embolism and immobility harms. Use damage-control external fixation in unstable polytrauma. Watch for fat embolism syndrome (hypoxia, confusion, petechiae 24–72 hours), compartment syndrome and VTE. Children: management by age, as Pavlik harness (< 6 months), spica cast (6 months to about 5 years), flexible intramedullary nails (about 5–11 years) and rigid or plate fixation in adolescents. Consider non-accidental injury in non-ambulant infants.",
age: "All ages", specs: ["ortho","emerg","paeds"],
keywords: ["femoral shaft fracture","femur fracture","intramedullary nailing femur","Thomas splint","traction splint","fascia iliaca block","fat embolism femur","atypical femoral fracture bisphosphonate","spica cast child femur","flexible nails femur child","polytrauma femur","blood loss femur fracture"],
related: ["trauma-adult","compartment-adult","major-haemorrhage","fractures-child","child-abuse","hipfx-adult","bone-metastases","fracture-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adults: traction splint, analgesia block, early IM nailing (&lt; 24 h) if stable; damage control if unstable. Children: Pavlik &lt; 6 months, spica to ~5–6 years, flexible nails ~5–11 years; think abuse in young children.${r(1,2)}</p>
<div class="glance">
<div><h4>Blood loss</h4><p>1–1.5 L.</p></div>
<div><h4>Splint</h4><p>Traction.</p></div>
<div><h4>Analgesia</h4><p>Fascia iliaca.</p></div>
<div><h4>Fix</h4><p>IM nail.</p></div>
<div><h4>Watch</h4><p>Fat embolism.</p></div>
<div><h4>Child</h4><p>By age.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A traction splint and fascia iliaca block make transfer over long mountain roads safer; IM nailing is done at JDWNRH and regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Early fixation reduces pulmonary complications and mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Strong muscle pull causes shortening and angulation; marrow fat release can cause fat embolism.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age cut-offs for paediatric methods.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Severe thigh pain, deformity, shortening, swelling, shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hip fracture, pathological fracture, knee injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray full femur including hip and knee; CT femoral neck in high-energy cases.</li><li>FBC, crossmatch.</li></ul>
` },

{ id: "staging", title: "Femur tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="femcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate; traction splint; nerve block.</li><li>Open fracture: antibiotics &lt; 1 h, tetanus.</li><li>IM nail within 24 h if stable; ex-fix if unstable.</li><li>VTE prophylaxis; early mobilisation.</li><li>Children: age-based method; screen for abuse.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("bupivacaine")} (block); ${dr("cefazolin")}; ${dr("td_vaccine")}; ${dr("enoxaparin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bisphosphonate users with thigh pain: X-ray both femurs.</li><li>Infants: skeletal survey if abuse suspected.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Polytrauma, lactate 6", "Damage control ex-fix"],["Confusion + hypoxia day 2", "Fat embolism — supportive"],["Non-walking infant with femur fracture", "Safeguarding assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, fat embolism, compartment syndrome, VTE, nonunion, malunion, infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-rays to union; physiotherapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Femoral shaft fracture", [F.s("ATLS, splint, block"), F.a, F.d("Physiologically stable?"), F.b([["Yes", F.e("IM nail &lt; 24 h")], ["No", F.e("Damage control ex-fix")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing femoral neck fracture", "AVN", "Image hip"],["No traction splint", "Pain, bleeding", "Apply"],["Ignoring abuse in infant", "Repeat harm", "Safeguard"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Blood loss in femoral shaft fracture?", "1–1.5 L.")}
${qa("Intern/MO", "Best analgesic block?", "Fascia iliaca / femoral nerve block.")}
${qa("Specialist", "Child under 6 months?", "Pavlik harness.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paediatric femoral shaft fractures review (Indian J Orthop) (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s43465-020-00281-6.pdf" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Orthobullets. Femoral shaft fractures — paediatric (via search summary). <a href="https://www.orthobullets.com/pediatrics/4019/femoral-shaft-fractures--pediatric" target="_blank" rel="noopener">Orthobullets</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Paediatric age-based management, abuse", "<span class='warn'>Search summary</span>", "Reviews"],["Adult nailing timing, blood loss, fat embolism", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "femcalc"]], "qc")}
` }
]
});
