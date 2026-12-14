/* Wrist fractures: distal radius (Colles, Smith, intra-articular, torus) and scaphoid — NEW (batch N-102, 14 Dec 2026).
   Related: fracture-adult, fracture-rehab, osteoporosis-adult, hand-injuries, carpal-tunnel-adult, complex-regional-pain-syndrome, trauma-adult,
   trauma-child, older-people-health.
   Sources read: Bhutan STG 2024 13.2 Fractures and dislocations (causes, signs — pain, swelling, deformity, point tenderness, crepitus;
   X-ray if available; open fractures; management text partly unreadable). Merck Manual Professional, Distal radius fractures (FOOSH, Colles
   dorsal, Smith volar, ulnar styloid, median nerve injury, AP/lateral X-ray, CT for intra-articular, closed reduction with haematoma
   block/opioid, immobilise 15–30° extension in volar or sugar-tong splint, ORIF if intra-articular/impacted/failed reduction, orthopaedic
   follow-up within 1 week, move fingers/elbow/shoulder) and Scaphoid fractures (snuffbox tenderness, axial thumb compression, only ~70%
   seen on first X-ray, MRI best, presumptive thumb spica and re-examination at 1 week, cast up to 6–8 weeks, ORIF if displaced,
   osteonecrosis). NICE NG38 Fractures (non-complex): MRI first-line for suspected scaphoid; Bier's block; no nitrous oxide alone;
   no rigid cast for torus, discharge without follow-up; manipulation + cast in adults; K-wire vs ORIF; surgery within 72 h
   (intra-articular) / 7 days (extra-articular); children below-elbow cast or K-wire. Marked: acceptable radiographic parameters,
   cast durations, osteoporosis screening, Bhutan MRI access (expert/local). No image used. */
registerPage({
id: "wrist-fractures",
title: "Wrist fractures (distal radius and scaphoid)",
subtitle: "Breaks of the lower end of the radius and of the scaphoid, usually after a fall on an outstretched hand. Distal radius fractures are very common in older women (often a sign of osteoporosis) and in children (buckle fractures). Scaphoid fractures are often invisible on the first X-ray, so a tender snuffbox is treated as a fracture until proved otherwise.",
age: "All ages (older adults, young adults, children)", specs: ["ortho", "emerg"],
keywords: ["wrist fracture", "distal radius fracture", "Colles fracture", "Smith fracture", "Barton fracture", "torus fracture", "buckle fracture", "scaphoid fracture", "snuffbox tenderness", "FOOSH", "fall on outstretched hand", "dinner fork deformity", "Bier's block", "haematoma block", "thumb spica", "avascular necrosis scaphoid"],
related: ["fracture-adult", "fracture-rehab", "osteoporosis-adult", "hand-injuries", "carpal-tunnel-adult", "complex-regional-pain-syndrome", "trauma-adult", "trauma-child", "older-people-health"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Distal radius:</b> reduce displaced fractures under haematoma or Bier's block, immobilise in a volar or sugar-tong splint, and see in fracture clinic within 1 week; intra-articular, badly impacted or failed reductions need fixation (Merck; NICE NG38).${r(1)}${r(3)} <b>Scaphoid:</b> snuffbox tenderness with a normal X-ray → thumb spica and MRI (or repeat X-ray at 1 week) (Merck; NICE).${r(2)} <b>Torus (buckle) fractures in children:</b> removable splint, no cast, no follow-up (NICE).${r(3)}</p>
<div class="glance">
<div><h4>Colles</h4><p>Dorsal displacement — 'dinner fork'.</p></div>
<div><h4>Smith</h4><p>Volar displacement — unstable.</p></div>
<div><h4>Nerve</h4><p>Check median nerve before and after.</p></div>
<div><h4>Scaphoid</h4><p>30% missed on first X-ray.</p></div>
<div><h4>Scaphoid risk</h4><p>Avascular necrosis, non-union.</p></div>
<div><h4>Torus</h4><p>Splint, discharge.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 (13.2): suspect a fracture with pain, swelling, deformity, point tenderness and crepitus; X-ray if available; splint and refer ${r(4)}. Falls on icy paths in winter and from trees, roofs and archery-ground celebrations cause many wrist fractures in Bhutan ${LB.loc()}. MRI is only available at JDWNRH, so most suspected scaphoid fractures are managed with a thumb spica and repeat X-ray at 10–14 days ${LB.loc()}. Older women with wrist fractures should be assessed for osteoporosis (see osteoporosis-adult).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Fracture", "Mechanism / feature", "Source"], [
["Colles (dorsally displaced distal radius)", "Fall on outstretched hand; dorsal angulation, often with ulnar styloid fracture; commonest in older adults", "Merck"],
["Smith (volar displaced)", "Fall on a flexed wrist", "Merck"],
["Intra-articular distal radius (e.g. Barton)", "Fracture enters the joint — CT; usually needs fixation", "Merck; NICE"],
["Torus (buckle)", "Child; cortex buckles without breaking through", "NICE NG38"],
["Scaphoid", "Hyperextension; commonest carpal fracture; blood supply enters distally so proximal pole can die", "Merck"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Scaphoid blood supply (Merck)", [F.e("Vessels enter the distal scaphoid"), F.a, F.e("Fracture through the waist/proximal pole cuts supply"), F.a, F.b([["Missed / not immobilised", F.e("Non-union, avascular necrosis")], ["Late", F.e("Wrist arthritis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE NG38", "Merck / common practice", "This guide"], [
["Imaging suspected scaphoid", "MRI first-line", "X-ray, splint, repeat at 1 week; MRI if still suspected", "MRI where available; otherwise splint + repeat X-ray " + LB.loc()],
["Anaesthesia for reduction", "Bier's block; not nitrous oxide alone", "Haematoma block or opioid", "Haematoma or Bier's block"],
["Older adults with displaced fractures", "Manipulation + cast", "Often fixation", "Cast for most low-demand older adults " + LB.exp()],
["Torus fractures", "Removable splint, no follow-up", "Plaster cast and clinic", "NICE"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Fall on an outstretched hand; wrist pain, swelling, deformity ('dinner fork' in Colles) (Merck) ${r(1)}.</li>
<li>Check median nerve (sensation of index fingertip, thumb opposition), radial pulse and capillary refill, skin integrity (open fracture) (Merck).</li>
<li>Scaphoid: radial-sided wrist pain; tenderness in the anatomical snuffbox (especially with ulnar deviation), pain on axial thumb compression and on resisted supination (Merck) ${r(2)}.</li>
<li>Examine the elbow and shoulder too (associated injuries).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Wrist sprain / scapholunate ligament injury", "Normal X-ray, gap between scaphoid and lunate on stress view " + LB.exp()],
["Perilunate / lunate dislocation", "Severe injury, median nerve symptoms; lateral X-ray shows lunate tipped — urgent " + LB.exp()],
["Distal radioulnar joint injury", "Ulnar-sided pain, prominent ulna"],
["De Quervain tenosynovitis", "No trauma; Finkelstein test (see hand-elbow-tendinopathy)"],
["Child: physeal (Salter-Harris) fracture", "Growth plate involvement — orthopaedic follow-up"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Wrist X-ray AP and lateral", "Distal radius fractures (Merck)"],
["Scaphoid views (AP, lateral, oblique, ulnar-deviated PA)", "Suspected scaphoid; often normal at first (Merck)"],
["MRI", "First-line for suspected scaphoid if available (NICE); more accurate than CT or bone scan (Merck)"],
["CT", "Intra-articular distal radius; planning fixation (Merck)"],
["Post-reduction X-ray", "Confirm position"],
["Bone density / FRAX", "Older adults with fragility fracture " + LB.exp()]])}
<p>Acceptable position after reduction in adults (rough guide): radial shortening &lt; 3 mm, dorsal tilt &lt; 10°, intra-articular step &lt; 2 mm ${LB.exp("parameters")}.</p>
` },

{ id: "staging", title: "Wrist fracture tool", html: `
<p>Enter age and the X-ray finding and tick the clinical points: the tool gives the plan (Merck; NICE NG38).</p>
<div class="calc" data-calc="wristfx"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Distal radius (Merck; NICE NG38)</h4>
<ul>
<li>Analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}, ${dr("morphine")} if severe), elevate, remove rings.</li>
<li>Undisplaced: splint or below-elbow cast ~4–6 weeks ${LB.exp("duration")}.</li>
<li>Dorsally displaced: closed reduction under haematoma block (10 mL 1% lidocaine into the fracture ${LB.exp("dose")}) or Bier's block (${dr("bupivacaine")} is <b>not</b> used for Bier's block — prilocaine/lidocaine only ${LB.exp()}); finger-trap traction helps; immobilise in 15–30° extension in a volar or sugar-tong splint.</li>
<li>Fixation (K-wires if the joint surface can be closed-reduced, otherwise ORIF) for intra-articular, markedly impacted or unstable fractures, or failed reduction — within 72 h for intra-articular and 7 days for extra-articular fractures (NICE) ${r(3)}.</li>
<li>Open fractures: IV ${dr("cefazolin")}, tetanus, urgent debridement (Bhutan STG; Merck).</li>
<li>Children: torus → removable splint, discharge; displaced → manipulation and below-elbow cast or K-wires (NICE).</li>
<li>Exercise fingers, elbow and shoulder daily (Merck).</li>
</ul>
<h4>Scaphoid (Merck; NICE)</h4>
<ul>
<li>Clinical suspicion + normal X-ray: thumb spica splint; MRI (NICE) or re-examine and repeat X-ray at ~1 week (Merck).</li>
<li>Undisplaced fracture: thumb spica cast up to 6–8 weeks (longer for proximal pole) ${LB.exp("proximal pole")}; X-ray or CT to confirm union.</li>
<li>Displaced fracture or proximal pole: refer for ORIF (Merck).</li>
</ul>
<h4>Bone health</h4>
<ul><li>Over 50 with a low-energy wrist fracture: assess for osteoporosis; ${dr("calcium_vitd")} and ${dr("alendronate")} as indicated (see osteoporosis-adult) ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Lidocaine 1% (plain)", "Haematoma block", "Aspirate blood first " + LB.exp()],
[dr("paracetamol") + " + " + dr("ibuprofen"), "Pain", "Short course"],
[dr("morphine"), "Severe pain / reduction", "Titrate IV"],
[dr("cefazolin"), "Open fracture", "Within 1 h " + LB.exp()],
[dr("calcium_vitd") + ", " + dr("alendronate"), "Fragility fracture", "See osteoporosis-adult"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Fragility fracture — falls and bone assessment; most treated in a cast " + LB.exp()],
["Children", "Torus: splint, no follow-up; physeal injuries need orthopaedic review (NICE)"],
["Young adults, high-energy injury", "Intra-articular, scaphoid and carpal injuries — CT, early fixation"],
["Manual workers / dominant hand", "Function priority — lower threshold for fixation " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["70-year-old woman, Colles fracture, 20° dorsal tilt", "Haematoma block, reduce, sugar-tong splint, clinic in 1 week; bone health"],
["Young man, snuffbox tender, X-ray normal, no MRI", "Thumb spica; repeat X-ray 10–14 days"],
["Child, buckle fracture on X-ray", "Removable splint; no follow-up"],
["Tingling index finger rising after reduction", "Loosen splint, recheck; urgent ortho if worse (acute carpal tunnel)"],
["Fracture line into the joint with a 3 mm step", "CT; refer for fixation within 72 h"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Median nerve injury, acute carpal tunnel syndrome", "Merck"],
["Malunion, stiffness, post-traumatic arthritis", "Merck"],
["Complex regional pain syndrome", "Merck"],
["Scaphoid non-union, avascular necrosis", "Merck"],
["Extensor pollicis longus rupture (late)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Fracture clinic within 1 week with X-ray to detect re-displacement (Merck).</li>
<li>Remove cast at ~4–6 weeks (radius) or 6–8 weeks (scaphoid) with X-ray ${LB.exp()}.</li>
<li>Physiotherapy for stiffness; watch for CRPS (pain out of proportion, swelling, colour change).</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fall on outstretched hand", [F.s("Check nerve, pulse, skin → X-ray"), F.a, F.d("Fracture?"), F.a, F.b([["Distal radius", F.d("Displaced / intra-articular?")], ["None, snuffbox tender", F.e("Thumb spica; MRI or repeat X-ray 1 week")], ["Scaphoid", F.e("Undisplaced: spica cast; displaced: ORIF")]]), F.a, F.b([["Extra-articular", F.e("Reduce + splint; clinic 1 week")], ["Intra-articular", F.e("CT; fixation within 72 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Sending home a tender snuffbox with a normal X-ray", "Scaphoid non-union", "Splint and re-image"],
["Not checking the median nerve", "Missed acute carpal tunnel", "Document before/after reduction"],
["Casting a buckle fracture", "Unneeded clinic visits, skin problems", "Removable splint"],
["Not treating the osteoporosis", "Next fracture is the hip", "Bone health assessment"],
["Immobilising fingers/shoulder", "Stiffness", "Early movement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Colles vs Smith fracture?", "Colles: distal fragment displaced dorsally; Smith: volar (Merck).")}
${qa("Student", "Which nerve is at risk in distal radius fractures?", "Median nerve (Merck).")}
${qa("Intern/MO", "What proportion of scaphoid fractures show on first X-ray?", "About 70% (Merck).")}
${qa("Intern/MO", "Management of a torus fracture?", "Removable splint, no rigid cast, discharge without follow-up (NICE NG38).")}
${qa("Specialist", "Timing of surgery for distal radius fractures (NICE)?", "Within 72 h for intra-articular and within 7 days for extra-articular fractures.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Distal radius fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/distal-radius-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Scaphoid (navicular) fractures. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/fractures/scaphoid-navicular-fractures" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NICE NG38. Fractures (non-complex): assessment and management. <a href="https://www.nice.org.uk/guidance/ng38/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.2 Fractures and dislocations.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.2", "<span class='pass'>Read</span>", "General fracture advice"],
["Merck distal radius, Merck scaphoid, NICE NG38", "<span class='pass'>Read directly</span>", "Reduction, imaging, fixation timing, torus"],
["Radiographic parameters, cast durations, Bier's block agents, osteoporosis link, Bhutan MRI access", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "wristfx"]], "qc")}` }
]
});
