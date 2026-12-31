/* Bone cysts in children (simple and aneurysmal) — NEW (batch N-381, 22 Dec 2026). Related: bone-tumours, fibrous-dysplasia, fractures-child, humerus-fractures-adult, limping-child, femoral-shaft-fracture, stress-fractures, fracture-nonunion, skeletal-xray-interpretation, neurocutaneous-syndromes. Sources (search summaries): StatPearls unicameral bone cyst (NBK470587 — fallen fragment, observation, steroid injection, curettage for pathological fracture, recurrence up to 50%); pooled treatment review (PMC6138978 — methylprednisolone 77%, marrow 78%, nails ~100%, screws 89%); CHOP UBC page. ABC features, MRI, sclerotherapy, embolisation, denosumab, biopsy, femoral fixation recalled, marked. Calculator: bccalc. */
registerPage({
id: "bone-cysts",
title: "Bone cysts in children (simple and aneurysmal)",
subtitle: "Reviews (via search summary): unicameral (simple) bone cyst — \"fallen fragment\" sign (fracture fragment settling in dependent part of cyst, moving with position) is diagnostic; treatment not required unless large, causing deformity/symptoms or impending fracture; methylprednisolone injection (healing ~77%), bone marrow injection (~78%), flexible intramedullary nails nearly 100% healing, cannulated screw decompression ~89% (heterogeneous studies); curettage and grafting for pathological fractures with high refracture/malunion risk; proximal humerus fractures usually treated by immobilisation first; recurrence up to 50%. Recalled: UBC — fluid-filled, central metaphyseal, proximal humerus/femur, ages 5–15, often found after pathological fracture, moves away from physis with growth; aneurysmal bone cyst (ABC) — expansile, eccentric, blood-filled with fluid–fluid levels on MRI, painful, ages 10–20, can be secondary to other tumours; ABC treatment — curettage with adjuvant and grafting, sclerotherapy (polidocanol), embolisation for pelvis/spine, denosumab selected; biopsy to exclude telangiectatic osteosarcoma; proximal femur cysts at risk of fracture — prophylactic fixation;",
age: "Children and adolescents (5–20 years)", specs: ["ortho","paeds"],
keywords: ["bone cyst","unicameral bone cyst","simple bone cyst","aneurysmal bone cyst","fallen fragment sign","pathological fracture child","fluid-fluid level bone","proximal humerus cyst","bone lesion child","expansile bone lesion"],
related: ["bone-tumours","fibrous-dysplasia","fractures-child","humerus-fractures-adult","limping-child","femoral-shaft-fracture","stress-fractures","fracture-nonunion","skeletal-xray-interpretation","neurocutaneous-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bone cysts are benign, usually found in children after a fracture through weakened bone: a simple (unicameral) cyst is a fluid-filled hole near the growth plate of the upper arm or thigh bone, often recognised by a "fallen fragment" on X-ray; many heal after fracture or with steroid/marrow injection or fixation; an aneurysmal bone cyst is a painful, expanding blood-filled lesion with fluid levels on MRI that needs biopsy (to exclude a rare cancer) and curettage, sclerotherapy or embolisation.${r(1,2)}</p>
<div class="glance">
<div><h4>Simple</h4><p>Central, fluid.</p></div>
<div><h4>Sign</h4><p>Fallen fragment.</p></div>
<div><h4>Aneurysmal</h4><p>Expansile, blood.</p></div>
<div><h4>MRI</h4><p>Fluid levels.</p></div>
<div><h4>Treat</h4><p>Inject, fix, curette.</p></div>
<div><h4>Exclude</h4><p>Osteosarcoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with a fracture after minor trauma should have the X-ray reviewed for a bone lesion; simple cysts of the humerus can be managed in a sling first, while femoral cysts and aneurysmal cysts need orthopaedic referral to JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>UBC is common; ABC rarer, more aggressive (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>UBC — obstructed venous drainage/fluid accumulation; ABC — USP6 rearrangement in primary lesions, haemorrhagic cavities.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best first treatment for UBC.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painless until fracture (UBC).</li><li>Pain and swelling, expanding (ABC).</li><li>Limp with femoral lesions.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fibrous dysplasia, non-ossifying fibroma, giant cell tumour, telangiectatic osteosarcoma, osteomyelitis (Brodie abscess), Langerhans cell histiocytosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray: central lucent metaphyseal (UBC); eccentric expansile (ABC).</li><li>MRI: fluid–fluid levels (ABC).</li><li>Biopsy for ABC/atypical lesions.</li></ul>
` },

{ id: "staging", title: "Cyst tool", html: `
<p>Enter features: the tool suggests type and management.</p>
<div class="calc" data-calc="bccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>UBC humerus with fracture: sling, let fracture heal, reassess.${r(1,2)}</li><li>Persistent/large UBC: steroid or marrow injection, flexible nails, decompression screws.</li><li>Proximal femur: fixation to prevent fracture/deformity.</li><li>ABC: biopsy, curettage + adjuvant + graft, sclerotherapy, embolisation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")} injection (specialist); analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spine/pelvis ABC: embolisation, specialist centre.</li><li>Recurrent cysts: repeat procedures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Humerus fracture through cyst, age 9", "Sling, follow-up X-ray"],["Femoral neck cyst", "Orthopaedic fixation"],["Expansile painful lesion with fluid levels", "Biopsy, ABC treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pathological fracture, growth disturbance, malunion, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray every 3–6 months until healed/skeletal maturity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lucent bone lesion in child", [F.s("X-ray features"), F.a, F.d("Central, fallen fragment?"), F.b([["Yes", F.e("UBC — conservative/injection")], ["No", F.e("MRI ± biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing lesion on fracture film", "Refracture", "Look at bone quality"],["Treating ABC without biopsy", "Missed osteosarcoma", "Biopsy"],["Observing femoral neck cyst", "Fracture, AVN", "Refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic X-ray sign of UBC?", "Fallen fragment sign.")}
${qa("Intern/MO", "MRI finding in ABC?", "Fluid–fluid levels.")}
${qa("Specialist", "Key differential of ABC?", "Telangiectatic osteosarcoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Unicameral bone cyst (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK470587/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Treatment of UBC: pooled review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6138978/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["UBC sign, treatments, recurrence", "<span class='warn'>Search summary</span>", "StatPearls, review"],["ABC features and treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bccalc"]], "qc")}
` }
]
});
