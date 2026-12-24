/* Musculoskeletal (limb) X-ray interpretation — NEW (batch N-357, 22 Dec 2026). Related: fracture-adult, fractures-child, wrist-fractures, ankle-fractures, stress-fractures, bone-tumours, child-abuse, chest-xray-interpretation, osteoporotic-vertebral-fracture, pelvic-fractures. Sources (search summaries): University of Cape Town Open Books — Approach to orthopaedic X-rays (ABCS: adequacy, bone, cartilage, soft tissue; Rule of Twos: two views, two joints, two limbs, two occasions, two opinions; fracture description location/pattern/displacement of distal relative to proximal); Geeky Medics MSK X-ray interpretation OSCE guide; Radiology Masterclass MSK principles; Radiopaedia MSK X-ray ABCDE summary; soft tissue swelling/effusion as occult fracture sign. Salter-Harris, occult scaphoid/hip MRI, fat pad, lesion and NAI patterns recalled, marked. Calculator: xrayfxcalc. */
registerPage({
id: "skeletal-xray-interpretation",
title: "Musculoskeletal (limb) X-ray interpretation",
subtitle: "A systematic approach (via search summary). ABCS: Adequacy; Alignment and bone (cortex, texture); Cartilage and joint space; Soft tissues: swelling and effusion may mean an occult fracture; Rule of twos: Two views (AP and lateral); Two joints (above and below); Two limbs (comparison in children); Two occasions (before and after reduction); Two opinions; Describe a fracture by site (diaphysis, metaphysis, epiphysis; intra- or extra-articular), pattern (transverse, oblique, spiral, comminuted) and displacement of the distal fragment. Recalled: Salter-Harris I–V for physeal fractures; Scaphoid and occult hip fractures need MRI if clinical suspicion stays; Fat pad sign at the elbow; Lucent lesions: think infection or tumour; Fracture patterns suggesting abuse;",
age: "All ages", specs: ["ortho","emerg","paeds"],
keywords: ["musculoskeletal X-ray","fracture description","ABCS approach","rule of twos","Salter-Harris","occult fracture","fat pad sign","scaphoid fracture","joint effusion X-ray","displacement angulation","bone lesion X-ray","non-accidental injury fractures"],
related: ["fracture-adult","fractures-child","wrist-fractures","ankle-fractures","stress-fractures","bone-tumours","child-abuse","chest-xray-interpretation","osteoporotic-vertebral-fracture","pelvic-fractures"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Read every limb X-ray the same way — check the patient, side and that there are two views including the joints above and below; then alignment, each cortex traced all the way round, bone texture, joint spaces and soft tissues (an effusion or fat pad sign can be the only clue) — and describe any fracture by bone, site, whether it enters the joint, pattern, and displacement or angulation of the distal fragment; if the X-ray is normal but you suspect a scaphoid or hip fracture, immobilise and arrange MRI or repeat imaging.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Views</h4><p>Two.</p></div>
<div><h4>Joints</h4><p>Above + below.</p></div>
<div><h4>Trace</h4><p>Every cortex.</p></div>
<div><h4>Soft tissue</h4><p>Effusion, fat pad.</p></div>
<div><h4>Describe</h4><p>Site, pattern, displacement.</p></div>
<div><h4>Normal X-ray?</h4><p>Occult fracture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, district hospitals often read X-rays without a radiologist — use the same checklist each time, and send images to a referral centre when unsure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Missed fractures are a leading ED diagnostic error (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pattern reflects mechanism: transverse (direct), spiral (torsion), avulsion (tendon pull).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ABCS vs ABCDE mnemonics.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Correlate tenderness site with image.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Accessory ossicles, growth plates, nutrient canals, sesamoids.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Extra views (scaphoid, oblique); CT for complex articular; MRI for occult.</li></ul>
` },

{ id: "staging", title: "Fracture description tool", html: `
<p>Enter features: the tool builds a description and flags.</p>
<div class="calc" data-calc="xrayfxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immobilise, analgesia, refer per injury.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} and ${dr("ibuprofen")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth plates, buckle fractures, compare with other side.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Snuffbox tenderness, normal X-ray", "Immobilise; MRI or repeat"],["Infant with metaphyseal corner fracture", "Safeguarding, skeletal survey"],["Lytic lesion, pathological fracture", "Cancer work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed fracture, malunion, AVN.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Fracture clinic; radiology report reconciliation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Limb X-ray", [F.s("Adequacy, two views"), F.a, F.d("Fracture seen?"), F.b([["Yes", F.e("Describe and manage")], ["No", F.e("Occult? soft tissue signs → MRI/repeat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["One view only", "Missed fracture", "Two views"],["Satisfaction of search", "Second fracture missed", "Keep looking"],["Ignoring effusion", "Occult fracture", "Check soft tissues"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Rule of twos: views?", "Two (AP and lateral).")}
${qa("Intern/MO", "Displacement described by?", "Distal fragment relative to proximal.")}
${qa("Specialist", "Physeal classification?", "Salter-Harris.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">UCT Approach to orthopaedic X-rays (via search summary). <a href="https://openbooks.uct.ac.za/uct/catalog/download/36/54/1947?inline=1" target="_blank" rel="noopener">UCT</a></li>
<li id="ref-2">Radiology Masterclass MSK principles (via search summary). <a href="https://radiologymasterclass.co.uk/tutorials/musculoskeletal/principles/bones_joints_x-ray_page3" target="_blank" rel="noopener">RM</a></li>
<li id="ref-3">Geeky Medics MSK X-ray guide (via search summary). <a href="https://geekymedics.com/musculoskeletal-msk-x-ray-interpretation-osce-guide/" target="_blank" rel="noopener">Geeky Medics</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Framework", "<span class='warn'>Search summary</span>", "Teaching sources"],["Salter-Harris, occult", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "xrayfxcalc"]], "qc")}
` }
]
});
