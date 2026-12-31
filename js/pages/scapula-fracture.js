/* Scapula fracture — NEW (batch N-386, 22 Dec 2026). Related: shoulder-adult, clavicle-fractures, humerus-fractures-adult, rib-fractures, thoracic-trauma, pulmonary-contusion, brachial-plexopathy, shoulder-dislocation, trauma-adult, peripheral-vascular-injury. Sources (search summaries): scapula fracture reviews (PMC3508577, PMC3210281, PMC3702760, PMC7394799, PMC7789406 — associated injuries 80–95%, non-operative rates, indications, floating shoulder); 84 operatively treated neck/body fractures (PubMed 22036452 — associated injuries 94%, chest 70%, contraindications); UCSF orthopaedic trauma course slides (Kandemir 2023/2025). Imaging views, sling/rehab regimen, acromion/coracoid, scapulothoracic dissociation, child abuse recalled, marked. Calculator: scapcalc. */
registerPage({
id: "scapula-fracture",
title: "Scapula fracture",
subtitle: "Reviews (via search summary): usually high-energy blunt trauma with associated injuries in 80–95% — chest most common (70% in one operative series): rib fractures, pneumothorax, pulmonary contusion, plus head, arterial and brachial plexus injuries; non-operative management for most — 99% of isolated body and 83% of glenoid neck fractures treated non-operatively with good results; operative indications (no consensus) — glenoid articular step ≥ 3–5 mm or instability, glenopolar angle < 22°, medial/lateral displacement ≥ 20 mm, angulation ≥ 45°, double disruption of superior shoulder suspensory complex (floating shoulder — some fix clavicle alone); surgery contraindicated with severe TBI, unstable cervical spine, severe burns. Recalled: X-ray trauma series (AP, scapular Y, axillary), CT with 3D reconstruction for glenoid/displacement; body fractures — sling 1–2 weeks, early pendulum, ROM; acromion/coracoid fractures; scapulothoracic dissociation (lateral displacement, neurovascular injury — limb-threatening); scapula fracture in child without major trauma → consider abuse;",
age: "Adults (mostly young men after high-energy trauma)", specs: ["ortho","emerg","surg"],
keywords: ["scapula fracture","shoulder blade fracture","glenoid fracture","scapular neck fracture","floating shoulder","scapulothoracic dissociation","acromion fracture","coracoid fracture","scapula body fracture"],
related: ["shoulder-adult","clavicle-fractures","humerus-fractures-adult","rib-fractures","thoracic-trauma","pulmonary-contusion","brachial-plexopathy","shoulder-dislocation","trauma-adult","peripheral-vascular-injury"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A broken shoulder blade signals high-energy trauma — look hard for what came with it (rib fractures, pneumothorax, lung contusion, head, vascular and brachial plexus injuries are present in most); the fracture itself usually heals well in a sling with early movement, and surgery is reserved for a displaced glenoid joint surface, marked displacement or angulation, or a "floating shoulder" — get a CT to measure.${r(1,2)}</p>
<div class="glance">
<div><h4>Means</h4><p>High energy.</p></div>
<div><h4>Look for</h4><p>Chest injuries.</p></div>
<div><h4>Most</h4><p>Sling, early ROM.</p></div>
<div><h4>CT</h4><p>Measure.</p></div>
<div><h4>Surgery</h4><p>Glenoid, displacement.</p></div>
<div><h4>Danger</h4><p>Scapulothoracic dissociation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, scapula fractures follow road crashes and falls from heights or trees; treat the associated chest injuries first, use a sling, and refer displaced glenoid or floating shoulder injuries to orthopaedics at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1% of fractures; body and neck most common (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Scapula is protected by thick muscle; fracture requires large direct force or axial load through the arm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Displacement thresholds; floating shoulder fixation strategy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Shoulder/back pain, arm held adducted, swelling and bruising.</li><li>Associated chest signs; check pulses and plexus function.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Shoulder dislocation, proximal humerus fracture, clavicle fracture, rib fractures.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Shoulder trauma series; CXR.</li><li>CT with 3D for glenoid, displacement, angulation.</li><li>CT angiography if pulses abnormal.</li></ul>
` },

{ id: "staging", title: "Scapula tool", html: `
<p>Enter measurements: the tool suggests management.</p>
<div class="calc" data-calc="scapcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat chest and other injuries first.${r(1,2)}</li><li>Non-operative: sling 1–2 weeks, pendulum exercises, progressive ROM, strengthening at 6 weeks.</li><li>Operative (ORIF) for indications.</li><li>Scapulothoracic dissociation: vascular/plexus emergency.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}, ${dr("ibuprofen")}, ${dr("morphine")} as needed; regional blocks for rib injuries.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: scapula fracture without major trauma — consider abuse.</li><li>Older adults: low-energy fractures possible with osteoporosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Body fracture with 3 rib fractures", "Chest care, sling"],["Glenoid step 6 mm", "ORIF"],["Pulseless arm, wide scapula gap", "Scapulothoracic dissociation — vascular surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shoulder stiffness, malunion, rotator cuff weakness, neurovascular injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-rays at 1–2 and 6 weeks; physiotherapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scapula fracture", [F.s("ATLS, chest injuries"), F.a, F.d("Operative criteria on CT?"), F.b([["Yes", F.e("ORIF")], ["No", F.e("Sling, early ROM")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Focusing on scapula only", "Missed pneumothorax", "CXR/CT chest"],["Prolonged immobilisation", "Stiffness", "Early ROM"],["Not checking pulses", "Missed dissociation", "Neurovascular exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why look for other injuries?", "High energy — associated injuries in most.")}
${qa("Intern/MO", "Most are treated?", "Non-operatively.")}
${qa("Specialist", "Glenoid surgery threshold?", "Articular step about 3–5 mm or instability.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Scapula fractures review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3702760/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Operatively treated scapula neck and body fractures (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22036452/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Associated injuries, indications", "<span class='warn'>Search summary</span>", "Reviews"],["Rehab regimen, dissociation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "scapcalc"]], "qc")}
` }
]
});
