/* Clavicle fractures, acromioclavicular (AC) joint injuries and proximal humerus fractures — NEW (batch N-109, 14 Dec 2026).
   Related: shoulder-dislocation, shoulder-adult, fracture-adult, fractures-child, osteoporosis-adult, fracture-rehab, birth-injury.
   Sources read: Bhutan STG 2024 13.2 (general). Merck Manual Professional, Clavicle fractures (among most common, especially children; class A
   middle third ~80%; most treated with a sling; figure-of-eight braces not better than a simple sling; skin tenting → immediate orthopaedic
   consultation; subclavian vessels rarely damaged), Acromioclavicular joint sprains (sling, early range of motion; some severe → surgery),
   Proximal humeral fractures (Neer parts: displaced > 1 cm or angulated > 45°; almost 80% sling only; early mobilisation because of
   contractures; axillary nerve/artery). Marked: sling durations, surgical thresholds for displaced midshaft, osteoporosis link, Bhutan
   context (expert/local). No image used. */
registerPage({
id: "clavicle-fractures",
title: "Clavicle, AC joint and proximal humerus injuries",
subtitle: "Falls onto the shoulder break the collarbone in the young and the top of the humerus in the old; a blow to the point of the shoulder sprains the AC joint. Almost all heal in a simple sling with early movement — the exceptions are tented skin, neurovascular injury and badly displaced fractures.",
age: "All ages (clavicle: children and young adults; humerus: older adults)", specs: ["emerg", "ortho"],
keywords: ["clavicle fracture", "collarbone fracture", "broken collarbone", "acromioclavicular joint", "AC joint dislocation", "AC separation", "proximal humerus fracture", "humeral neck fracture", "figure of eight bandage", "shoulder girdle injury", "Neer classification"],
related: ["shoulder-dislocation", "shoulder-adult", "fracture-adult", "fractures-child", "osteoporosis-adult", "fracture-rehab", "birth-injury"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most clavicle fractures (≈ 80% middle third) heal in a <b>simple sling</b> — figure-of-eight bandages are no better (Merck).${r(1)} <b>Tented skin</b> needs immediate orthopaedic consultation (Merck).${r(1)} ≈ 80% of proximal humerus fractures need only a sling with <b>early mobilisation</b> to prevent stiffness (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Clavicle</h4><p>Sling.</p></div>
<div><h4>Figure-8</h4><p>Not better.</p></div>
<div><h4>Skin tented</h4><p>Ortho now.</p></div>
<div><h4>AC joint</h4><p>Sling, move.</p></div>
<div><h4>Humerus</h4><p>Sling, early motion.</p></div>
<div><h4>Older</h4><p>Bone health.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (13.2) advises splinting and referral for fractures ${r(3)}. A triangular sling from the health centre is enough for most of these injuries; avoid figure-of-eight bandages, which are uncomfortable and no better ${LB.loc()}. Older women with proximal humerus fractures should be assessed for osteoporosis and falls ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Injuries", html: `
${tbl(["Injury", "Typical patient", "Treatment (Merck)"], [
["Middle-third clavicle", "Child, young adult; fall on shoulder", "Sling"],
["Lateral-end clavicle", "Adult", "Sling; displaced → surgery"],
["AC joint sprain", "Sport, fall on point of shoulder", "Sling, early ROM; severe → surgery"],
["Proximal humerus", "Older adult, osteoporosis", "Sling (~80%), early motion; displaced multi-part → surgery"]])}
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Fall onto the shoulder (expert)", [F.e("Direct blow / fall on outstretched hand"), F.a, F.b([["Young bone", F.e("Clavicle fracture")], ["Blow to acromion", F.e("AC ligament tear")], ["Osteoporotic bone", F.e("Humeral neck fracture")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Figure-of-eight vs sling", "Figure-of-eight", "Sling (Merck)", "Sling"],
["Displaced midshaft (adult)", "Sling — non-union risk higher", "Plate fixation", "Discuss with orthopaedics " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Clavicle: deformity, tenderness, arm supported; check skin and neurovascular status (Merck) ${r(1)}.</li>
<li>AC: tender AC joint, step deformity; pain on cross-body adduction ${LB.exp()}.</li>
<li>Proximal humerus: bruising down the arm, axillary nerve (deltoid sensation) (Merck) ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Shoulder dislocation", "Squared shoulder (see shoulder-dislocation)"],
["Rotator cuff tear", "Weak abduction, older"],
["Sternoclavicular dislocation", "Medial swelling — posterior type is dangerous " + LB.exp()],
["Pathological fracture", "Minimal trauma"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["X-ray clavicle / shoulder (AP + Y)", "Confirm, displacement (Merck)"],
["Chest X-ray", "High energy — pneumothorax " + LB.exp()]])}
` },

{ id: "staging", title: "Shoulder girdle tool", html: `
<p>Choose the injury and tick findings: the tool gives the treatment and referral triggers (Merck).</p>
<div class="calc" data-calc="clavfx"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Sling for comfort; ${dr("paracetamol")}, ${dr("ibuprofen")}.</li>
<li>Clavicle: sling 2–4 weeks; gentle movement as pain allows (Merck; duration expert) ${r(1)}.</li>
<li>AC: sling, early range of motion (Merck).</li>
<li>Proximal humerus: sling, pendulum exercises within 1–2 weeks (Merck) ${r(2)}.</li>
<li>Refer: tented/open skin, neurovascular injury, displaced lateral clavicle, displaced multi-part humerus.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("paracetamol"), "1 g four times daily", ""],
[dr("ibuprofen"), "400 mg three times daily", "Caution in elderly"],
[dr("tramadol"), "50 mg 6-hourly", "Short term"],
[dr("calcium_vitd"), "Daily", "Older fragility fracture " + LB.exp()],
[dr("alendronate"), "70 mg weekly", "If osteoporosis (see osteoporosis-adult)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns", "Birth clavicle fracture — gentle handling (see birth-injury)"],
["Children", "Rapid healing, remodelling"],
["Older adults", "Humerus — osteoporosis, falls"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Boy fell from tree, midshaft clavicle", "Sling 2–3 weeks"],
["Skin white over fracture spike", "Urgent orthopaedics"],
["80-year-old, humeral neck fracture", "Sling, early pendulums, bone health"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Non-union, malunion", LB.exp()],
["Stiffness (humerus)", "Merck"],
["Axillary nerve/artery injury", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 1–2 weeks; X-ray only if displacement concern ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Shoulder girdle injury", [F.s("Skin, neurovascular check"), F.a, F.d("Threat?"), F.a, F.b([["Yes", F.e("Orthopaedics now")], ["No", F.e("X-ray; sling; early movement")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Figure-of-eight bandage", "Discomfort, no benefit", "Simple sling"],
["Long immobilisation of humerus", "Frozen shoulder", "Early pendulums"],
["Missing tented skin", "Open fracture", "Inspect"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common clavicle fracture site?", "Middle third, ~80% (Merck).")}
${qa("Intern/MO", "Is a figure-of-eight better than a sling?", "No (Merck).")}
${qa("Specialist", "Proportion of proximal humerus fractures managed with sling alone?", "About 80% (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Clavicle fractures; Acromioclavicular joint sprains. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/clavicle-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Proximal humeral fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/proximal-humeral-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2", "<span class='pass'>Read</span>", "General"],
["Merck clavicle, AC joint, proximal humerus", "<span class='pass'>Read directly</span>", "Sling, refer triggers"],
["Durations, surgical thresholds", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "clavfx"]], "qc")}` }
]
});
