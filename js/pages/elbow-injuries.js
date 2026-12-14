/* Adult elbow injuries: elbow dislocation, radial head fracture, olecranon fracture — NEW (batch N-108, 14 Dec 2026).
   Related: fracture-adult, wrist-fractures, hand-elbow-tendinopathy, pulled-elbow, fractures-child, trauma-adult, procedural-sedation.
   Sources read: Bhutan STG 2024 13.2 Fractures and dislocations (general). Merck Manual Professional, Elbow dislocations (most posterior,
   fall on extended arm; associated fractures, ulnar/median nerve and brachial artery injury; gentle sustained traction under sedation;
   check stability; post-reduction radiographs; immobilise), Radial head fractures (often not visible; fat pad signs — anterior displaced
   non-specific, posterior specific; sling and early range of motion for minimally displaced; rarely surgery), Isolated olecranon fractures
   (long-arm posterior splint, orthopaedic follow-up; displaced → surgery). Marked: elbow extension test, immobilisation limits,
   aspiration, Bhutan context (expert/local). No image used. */
registerPage({
id: "elbow-injuries",
title: "Elbow dislocation and elbow fractures (adults)",
subtitle: "A fall on the outstretched hand commonly injures the elbow. Posterior dislocation is obvious and must be reduced promptly with a nerve and pulse check; radial head fractures are often invisible on X-ray except for a 'fat pad' sign. Early movement prevents the stiffness that is the main long-term problem.",
age: "Adults and adolescents", specs: ["emerg", "ortho"],
keywords: ["elbow dislocation", "posterior elbow dislocation", "radial head fracture", "olecranon fracture", "fat pad sign", "sail sign", "terrible triad", "elbow injury", "elbow fracture adult", "fall on outstretched hand"],
related: ["fracture-adult", "wrist-fractures", "hand-elbow-tendinopathy", "pulled-elbow", "trauma-adult", "procedural-sedation"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most elbow dislocations are <b>posterior</b> — check ulnar/median nerves and brachial artery, reduce with gentle traction under sedation, test stability and X-ray after (Merck).${r(1)} A raised anterior or any posterior <b>fat pad</b> without visible fracture = radial head fracture until proven otherwise; treat with a sling and <b>early motion</b> (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Dislocation</h4><p>Posterior.</p></div>
<div><h4>Check</h4><p>Nerves, pulse.</p></div>
<div><h4>Fat pad</h4><p>Hidden fracture.</p></div>
<div><h4>Radial head</h4><p>Sling, move early.</p></div>
<div><h4>Olecranon</h4><p>Splint, ortho.</p></div>
<div><h4>Stiffness</h4><p>Avoid long splints.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (13.2) covers fractures and dislocations generally ${r(3)}. X-ray is available at district hospitals; health centres should splint and refer suspected dislocations with a documented neurovascular check ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Injuries", html: `
${tbl(["Injury", "Features (Merck)", "Treatment"], [
["Posterior elbow dislocation", "Deformity, olecranon prominent, flexed elbow", "Reduce, brief splint, early motion"],
["Radial head fracture", "Lateral tenderness, painful rotation, fat pad", "Sling, early motion; surgery if displaced/blocked"],
["Olecranon fracture", "Posterior tenderness, weak extension", "Splint; surgery if displaced"],
["Terrible triad", "Dislocation + radial head + coronoid fractures", "Surgery " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `
${F.chart("Fall on outstretched hand (Merck)", [F.e("Axial load through forearm"), F.a, F.b([["Radial head hits capitellum", F.e("Radial head fracture")], ["Hyperextension", F.e("Posterior dislocation")], ["Direct fall on elbow", F.e("Olecranon fracture")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "Current", "This guide"], [
["Immobilisation", "3–6 weeks in cast", "Short, early motion", "Move within days " + LB.exp()],
["Haemarthrosis aspiration", "Routine", "Optional for pain", "Selective " + LB.exp()]])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Inspect deformity, swelling; palpate radial head, olecranon, epicondyles.</li>
<li>Can the patient fully extend? Full extension makes fracture unlikely ${LB.exp()}.</li>
<li>Neurovascular: radial pulse, ulnar (little finger), median (thumb/index), radial (wrist extension) (Merck) ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Supracondylar fracture", "Children mainly (see fractures-child)"],
["Pulled elbow", "Toddler, no swelling (see pulled-elbow)"],
["Monteggia/Galeazzi", "Forearm fracture with joint dislocation"],
["Olecranon bursitis", "Fluctuant swelling, no trauma"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["X-ray AP + lateral", "Dislocation, fractures, fat pads (Merck)"],
["Post-reduction X-ray", "Missed fractures (Merck)"],
["CT", "Complex fractures " + LB.exp()]])}
` },

{ id: "staging", title: "Elbow injury tool", html: `
<p>Tick findings: the tool suggests the likely injury and its management (Merck).</p>
<div class="calc" data-calc="elbowinj"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Dislocation: analgesia/sedation (${dr("ketamine")}, ${dr("midazolam")} where trained); gentle sustained traction with forearm supinated; check stability, neurovascular status; X-ray; posterior splint at 90° for up to 1 week then movement (Merck) ${r(1)}.</li>
<li>Radial head (undisplaced, full passive motion): sling for comfort, active movement within days (Merck) ${r(2)}.</li>
<li>Olecranon: long-arm posterior splint, orthopaedic follow-up; displaced → surgery (Merck).</li>
<li>Open injuries: ${dr("cefazolin")}, tetanus, orthopaedics.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("paracetamol") + " + " + dr("ibuprofen"), "Standard", "Analgesia"],
[dr("morphine"), "0.1 mg/kg IV titrated", "Severe pain"],
[dr("ketamine"), "1–1.5 mg/kg IV", "Sedation for reduction " + LB.exp()],
[dr("cefazolin"), "2 g IV", "Open fracture " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Supracondylar fractures — different approach (see fractures-child)"],
["Older adults", "Osteoporotic fractures; stiffness"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Fell on hand, painful rotation, X-ray shows only a sail sign", "Radial head fracture — sling, early movement"],
["Dislocated elbow, cold hand", "Immediate reduction, vascular review"],
["Elbow re-dislocates in extension after reduction", "Unstable — orthopaedics"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Stiffness", LB.exp()],
["Nerve/artery injury", "Merck"],
["Instability, heterotopic ossification", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>1 week: check motion; physiotherapy ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Elbow injury", [F.s("Neurovascular check"), F.a, F.e("X-ray AP + lateral"), F.a, F.b([["Dislocation", F.e("Reduce, stability, X-ray, short splint")], ["Fat pad/radial head", F.e("Sling, early motion")], ["Olecranon", F.e("Splint, ortho")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring fat pad", "Missed fracture", "Treat as fracture"],
["Long cast", "Stiff elbow", "Early motion"],
["No post-reduction X-ray", "Missed fracture", "Always"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common direction of elbow dislocation?", "Posterior (Merck).")}
${qa("Intern/MO", "Which fat pad is specific for effusion?", "Posterior fat pad (Merck).")}
${qa("Specialist", "Treatment of undisplaced radial head fracture?", "Sling and early range of motion (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Elbow dislocations. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/dislocations/elbow-dislocations" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Radial head fractures; Isolated olecranon fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/radial-head-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2", "<span class='pass'>Read</span>", "General"],
["Merck elbow dislocation, radial head, olecranon", "<span class='pass'>Read directly</span>", "Reduction, fat pads"],
["Immobilisation limits, doses", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "elbowinj"]], "qc")}` }
]
});
